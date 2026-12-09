// A tiny API client. The release agent bumps the version and updates the changelog.
const VERSION = "2.4.0";

function userAgent() {
  return `tembo-release-demo/${VERSION}`;
}

module.exports = { VERSION, userAgent };
