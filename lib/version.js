// The app version shown in the page footer. Change it together with package.json; a test keeps the two the same.
export const APP_VERSION = '0.15.0';

/** "App version 0.11.0 · build 1a2b3c4". The build comes from the offline worker and changes with every deployed change. */
export function versionLine(build) {
  return `App version ${APP_VERSION}${build && build !== 'dev' ? ` · build ${build.slice(0, 7)}` : ''}`;
}
