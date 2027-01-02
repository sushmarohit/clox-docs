export const dynamic = 'force-static';
export const revalidate = 86400;

const ASSET_LINKS = [
  {
    relation: [
      'delegate_permission/common.handle_all_urls',
      'delegate_permission/common.get_login_creds',
    ],
    target: {
      namespace: 'android_app',
      package_name: 'com.au.clox',
      sha256_cert_fingerprints: [
        '14:D5:5B:65:0C:69:1E:02:F5:01:85:E5:55:66:C8:6F:A8:FE:F8:F7:41:BC:5D:5E:DC:E4:F7:33:AE:FE:9D:E8',
        'C0:08:3D:1D:DF:A5:E6:9B:A2:51:DD:FD:50:0B:E4:A2:76:6C:61:05:69:53:43:63:13:ED:2E:76:5A:45:2B:4E',
        '16:56:32:6E:A7:26:85:E6:A2:10:C0:DE:FF:39:E4:1C:80:35:B0:30:D6:53:5E:5E:26:BC:3C:D4:3D:25:06:F6',
      ],
    },
  },
];

export function GET() {
  return new Response(JSON.stringify(ASSET_LINKS, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
