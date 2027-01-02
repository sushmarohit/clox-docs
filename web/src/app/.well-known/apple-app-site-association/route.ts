export const dynamic = 'force-static';
export const revalidate = 86400;

const APPLE_APP_SITE_ASSOCIATION = {
  applinks: {
    details: [
      {
        appIDs: ['2496DQY6G4.com.au.clox'],
        components: [
          { '/': '/driver/invite/*' },
          { '/': '/invite/*' },
        ],
      },
    ],
  },
};

export function GET() {
  return new Response(JSON.stringify(APPLE_APP_SITE_ASSOCIATION, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
