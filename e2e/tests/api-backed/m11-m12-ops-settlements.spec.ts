import { test, expect } from '@playwright/test';
import { API_BASE, apiJson, loginAs, SEED } from '../../helpers/api';

// OTP throttle is 5/min — keep API-backed specs serial
test.describe.configure({ mode: 'serial' });

test.describe('API-backed — M11 Ops RBAC, scope & dispute escalation', () => {
  test('M11-1 Super can read national policy/tariffs/geography; State & Local denied (403)', async () => {
    const superAuth = await loginAs(SEED.super);
    const stateAuth = await loginAs(SEED.state);
    const localAuth = await loginAs(SEED.local);

    for (const path of ['/admin/platform-settings', '/admin/rate-floor/versions', '/ops/geography', '/ops/admins/partners']) {
      const sup = await apiJson(path, { token: superAuth.accessToken });
      expect(sup.status, `Super GET ${path}`).toBe(200);

      const sta = await apiJson(path, { token: stateAuth.accessToken });
      expect(sta.status, `State GET ${path}`).toBe(403);

      const loc = await apiJson(path, { token: localAuth.accessToken });
      expect(loc.status, `Local GET ${path}`).toBe(403);
    }

    // State & Local cannot edit national platform settings
    for (const [label, token] of [
      ['State', stateAuth.accessToken],
      ['Local', localAuth.accessToken],
    ] as const) {
      const patchRes = await apiJson('/admin/platform-settings', {
        method: 'PATCH',
        token,
        body: JSON.stringify({ gstRatePercent: 10 }),
      });
      expect(patchRes.status, `${label} PATCH /admin/platform-settings`).toBe(403);
    }

    // Dead M1 stub route is removed (must not return 2xx)
    const stubRes = await apiJson('/ops/policy/publish-stub', {
      method: 'POST',
      token: superAuth.accessToken,
      body: '{}',
    });
    expect(stubRes.status).toBe(404);
  });

  test('M11-2 Scoped ops dashboards & team hierarchy enforce role boundaries', async () => {
    const superAuth = await loginAs(SEED.super);
    const stateAuth = await loginAs(SEED.state);
    const localAuth = await loginAs(SEED.local);
    const senderAuth = await loginAs(SEED.sender);
    const carrierAuth = await loginAs(SEED.carrier);

    // All three ops tiers access their own scoped dashboard
    for (const [label, token] of [
      ['Super', superAuth.accessToken],
      ['State', stateAuth.accessToken],
      ['Local', localAuth.accessToken],
    ] as const) {
      const res = await apiJson('/ops/dashboard/stats', { token });
      expect(res.status, `${label} dashboard`).toBe(200);
    }

    // Marketplace customer roles cannot open ops dashboard
    for (const [label, token] of [
      ['Sender', senderAuth.accessToken],
      ['Carrier', carrierAuth.accessToken],
    ] as const) {
      const res = await apiJson('/ops/dashboard/stats', { token });
      expect(res.status, `${label} denied ops dashboard`).toBe(403);
    }

    // Super & State can list Local BDE team; Local BDE cannot
    expect((await apiJson('/ops/team', { token: superAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/ops/team', { token: stateAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/ops/team', { token: localAuth.accessToken })).status).toBe(403);
  });

  test('M11-3 Dispute escalation Local -> State -> Super & Local resolve denied (403)', async () => {
    const superAuth = await loginAs(SEED.super);
    const stateAuth = await loginAs(SEED.state);
    const localAuth = await loginAs(SEED.local);
    const senderAuth = await loginAs(SEED.sender);

    // Local BDE can never invoke final resolve endpoint (RolesGuard blocks with 403)
    const dummyUuid = '00000000-0000-4000-8000-000000000001';
    const localResolveDenied = await apiJson(`/disputes/${dummyUuid}/resolve`, {
      method: 'POST',
      token: localAuth.accessToken,
      body: JSON.stringify({
        ruling: 'FAVOR_SENDER',
        rulingNotes: 'Unauthorized local attempt',
        financialAdjustment: 'NONE',
      }),
    });
    expect(localResolveDenied.status).toBe(403);

    // Find an existing job owned by seed sender to exercise full escalation lifecycle
    const jobsRes = await apiJson<{ items?: Array<{ id: string }>; data?: Array<{ id: string }> } | Array<{ id: string }>>(
      '/jobs',
      { token: senderAuth.accessToken },
    );
    expect(jobsRes.status).toBe(200);
    const jobsList = Array.isArray(jobsRes.body)
      ? jobsRes.body
      : jobsRes.body.items ?? jobsRes.body.data ?? [];

    if (jobsList.length === 0) {
      // No seeded job in this DB — verify read endpoints still work across all 3 tiers
      expect((await apiJson('/disputes', { token: superAuth.accessToken })).status).toBe(200);
      expect((await apiJson('/disputes', { token: stateAuth.accessToken })).status).toBe(200);
      expect((await apiJson('/disputes', { token: localAuth.accessToken })).status).toBe(200);
      return;
    }

    const jobId = jobsList[0].id;
    const opened = await apiJson<{ id: string; status: string }>('/disputes', {
      method: 'POST',
      token: senderAuth.accessToken,
      body: JSON.stringify({
        jobId,
        type: 'GENERAL',
        reason: 'E2E M11 escalation verification',
        description: 'Automated test verifying Local -> State -> Super dispute escalation.',
      }),
    });
    expect([200, 201]).toContain(opened.status);
    const disputeId = opened.body.id;
    expect(disputeId).toBeTruthy();

    // 1. Local BDE first-line triage
    const triaged = await apiJson<{ status: string }>(`/disputes/${disputeId}/triage`, {
      method: 'POST',
      token: localAuth.accessToken,
      body: JSON.stringify({
        contactedSender: true,
        contactedCarrier: true,
        evidenceComplete: true,
        triageNotes: 'E2E triage complete; escalating to State Master.',
      }),
    });
    expect([200, 201]).toContain(triaged.status);

    // 2. Local BDE escalates to State Master
    const escState = await apiJson<{ status: string }>(`/disputes/${disputeId}/escalate`, {
      method: 'POST',
      token: localAuth.accessToken,
      body: JSON.stringify({ target: 'STATE', notes: 'Escalated to VIC State Master.' }),
    });
    expect([200, 201]).toContain(escState.status);

    // 3. State Master escalates to Super Admin
    const escSuper = await apiJson<{ status: string }>(`/disputes/${disputeId}/escalate`, {
      method: 'POST',
      token: stateAuth.accessToken,
      body: JSON.stringify({ target: 'SUPER', notes: 'Escalated to Super Admin for final ruling.' }),
    });
    expect([200, 201]).toContain(escSuper.status);

    // 4. Super Admin adjudicates with NONE financial adjustment (safe for E2E)
    const resolved = await apiJson<{ status: string }>(`/disputes/${disputeId}/resolve`, {
      method: 'POST',
      token: superAuth.accessToken,
      body: JSON.stringify({
        ruling: 'SPLIT',
        rulingNotes: 'E2E M11 final ruling confirmed.',
        financialAdjustment: 'NONE',
      }),
    });
    expect([200, 201]).toContain(resolved.status);
  });
});

test.describe('API-backed — M12 Settlements, reconciliation & finance RBAC', () => {
  test('M12-1 Finance overviews & CSV exports enforce strict role boundaries', async () => {
    const superAuth = await loginAs(SEED.super);
    const stateAuth = await loginAs(SEED.state);
    const localAuth = await loginAs(SEED.local);
    const carrierAuth = await loginAs(SEED.carrier);
    const senderAuth = await loginAs(SEED.sender);

    // Super Admin: global overview + CSV export
    expect((await apiJson('/settlements/finance/super', { token: superAuth.accessToken })).status).toBe(200);
    const superCsv = await fetch(`${API_BASE}/settlements/finance/super/export`, {
      headers: { authorization: `Bearer ${superAuth.accessToken}` },
    });
    expect(superCsv.status).toBe(200);
    expect(superCsv.headers.get('content-type') ?? '').toMatch(/text\/csv/i);

    // State & Local: denied national overview, allowed scoped partner overview + CSV
    for (const [label, token] of [
      ['State', stateAuth.accessToken],
      ['Local', localAuth.accessToken],
    ] as const) {
      expect((await apiJson('/settlements/finance/super', { token })).status, `${label} denied super finance`).toBe(403);
      expect((await apiJson('/settlements/finance/partner', { token })).status, `${label} partner finance`).toBe(200);
    }

    // Carrier: allowed carrier finance, denied super & sender finance
    expect((await apiJson('/settlements/finance/carrier', { token: carrierAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/settlements/finance/super', { token: carrierAuth.accessToken })).status).toBe(403);
    expect((await apiJson('/settlements/finance/sender', { token: carrierAuth.accessToken })).status).toBe(403);

    // Sender: allowed sender finance, denied super & carrier finance
    expect((await apiJson('/settlements/finance/sender', { token: senderAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/settlements/finance/super', { token: senderAuth.accessToken })).status).toBe(403);
    expect((await apiJson('/settlements/finance/carrier', { token: senderAuth.accessToken })).status).toBe(403);
  });

  test('M12-2 Settlement cycles dry-run & reconciliation are Super-only', async () => {
    const superAuth = await loginAs(SEED.super);
    const stateAuth = await loginAs(SEED.state);
    const localAuth = await loginAs(SEED.local);

    // Super can list cycles, inspect active cycle, run dryRun disbursement, and fetch reconciliation
    expect((await apiJson('/settlements/cycles', { token: superAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/settlements/cycles/active', { token: superAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/settlements/reconcile', { token: superAuth.accessToken })).status).toBe(200);

    const dryRun = await apiJson('/settlements/cycles/run', {
      method: 'POST',
      token: superAuth.accessToken,
      body: JSON.stringify({ dryRun: true }),
    });
    expect([200, 201]).toContain(dryRun.status);

    // State can view cycles list (read-only), but denied reconcile and disbursement run
    expect((await apiJson('/settlements/cycles', { token: stateAuth.accessToken })).status).toBe(200);
    expect((await apiJson('/settlements/reconcile', { token: stateAuth.accessToken })).status).toBe(403);
    expect(
      (
        await apiJson('/settlements/cycles/run', {
          method: 'POST',
          token: stateAuth.accessToken,
          body: JSON.stringify({ dryRun: true }),
        })
      ).status,
    ).toBe(403);

    // Local BDE denied cycles, reconcile, and disbursement run
    expect((await apiJson('/settlements/cycles', { token: localAuth.accessToken })).status).toBe(403);
    expect((await apiJson('/settlements/reconcile', { token: localAuth.accessToken })).status).toBe(403);
    expect(
      (
        await apiJson('/settlements/cycles/run', {
          method: 'POST',
          token: localAuth.accessToken,
          body: JSON.stringify({ dryRun: true }),
        })
      ).status,
    ).toBe(403);
  });
});
