const { spawnSync } = require('node:child_process');
const { existsSync } = require('node:fs');
const { resolve } = require('node:path');

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: 'inherit', ...options });
  if (result.error) {
    console.error(result.error.message);
  }
  return result.status ?? 1;
}

const args = process.argv.slice(2);
const expoCli = require.resolve('expo/bin/cli');

if (args.length === 1 && ['release', '--release'].includes(args[0])) {
  const androidDir = resolve(__dirname, '../android');
  const windows = process.platform === 'win32';
  const wrapper = windows ? 'gradlew.bat' : './gradlew';

  if (!existsSync(resolve(androidDir, wrapper))) {
    const status = run(process.execPath, [expoCli, 'prebuild', '--platform', 'android', '--no-install']);
    if (status !== 0) {
      process.exit(status);
    }
  }

  const gradleArgs = [':app:assembleRelease'];
  const options = { cwd: androidDir };
  if (windows) {
    const env = { ...process.env };
    const studioJava = resolve(process.env.ProgramFiles || 'C:/Program Files', 'Android/Android Studio/jbr');
    if (!env.JAVA_HOME && existsSync(resolve(studioJava, 'bin/java.exe'))) {
      env.JAVA_HOME = studioJava;
    }
    if (!env.ANDROID_HOME && !env.ANDROID_SDK_ROOT && env.LOCALAPPDATA) {
      const defaultSdk = resolve(env.LOCALAPPDATA, 'Android/Sdk');
      if (existsSync(resolve(defaultSdk, 'platform-tools/adb.exe'))) {
        env.ANDROID_HOME = defaultSdk;
      }
    }
    options.env = env;
    process.exitCode = run(process.env.ComSpec || 'cmd.exe', [
      '/d', '/c', 'gradlew.bat :app:assembleRelease -I ../scripts/android-dev.gradle',
    ], options);
  } else {
    process.exitCode = run(wrapper, gradleArgs, options);
  }
} else if (['release', '--release'].includes(args[0])) {
  console.error('Usage: npm run build:android release');
  process.exitCode = 1;
} else {
  process.exitCode = run(process.execPath, [expoCli, 'run:android', ...args]);
}
