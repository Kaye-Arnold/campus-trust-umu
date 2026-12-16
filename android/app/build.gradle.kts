plugins {
    id("com.android.application")
    // START: FlutterFire Configuration
    id("com.google.gms.google-services")
    // END: FlutterFire Configuration
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

android {
    namespace = "com.umu.v3.campustrust"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        // TODO: Specify your own unique Application ID (https://developer.android.com/studio/build/application-id.html).
        applicationId = "com.umu.v3.campustrust"
        // You can update the following values to match your application needs.
        // For more information, see: https://flutter.dev/to/review-gradle-config.
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    // Compress native libraries and dex inside the APK. Modern AGP stores
    // .so files uncompressed (page-aligned for direct mmap), which inflates
    // the raw APK file — good for Play Store delivery, wasteful for direct
    // sideload downloads from GitHub Releases. Legacy packaging keeps the
    // download small; the installer extracts the libraries on device.
    packaging {
        jniLibs {
            useLegacyPackaging = true

            // Publish an ARM-only APK: keep arm64-v8a AND armeabi-v7a —
            // budget devices in the target audience (e.g. the Tecno Pop 7,
            // Android Go builds) are 32-bit-only, and an arm64-only APK
            // fails to install there with INSTALL_FAILED_NO_MATCHING_ABIS
            // ("App not installed as the app isn't compatible with your
            // phone"). Strip only the x86/x86_64 emulator slices (the
            // native payload this app has is libflutter.so + libapp.so),
            // cutting the download to roughly a third of the all-ABI build.
            //
            // Two constraints force this mechanism instead of the usual
            // `ndk.abiFilters`:
            //   1. The read-only release workflow runs
            //      `flutter build apk --split-per-abi`, and AGP hard-fails
            //      when ndk.abiFilters overlaps the splits it configures
            //      ("Conflicting configuration ... cannot be present when
            //      splits abi filters are set"). The guard skips the
            //      excludes for that invocation so its per-ABI artifacts
            //      stay whole for all three ABIs.
            //   2. On current Flutter stable the Gradle plugin overwrites
            //      ndk.abiFilters with its own three-ABI list anyway, so
            //      excludes are the only thing that reliably shrinks the
            //      universal APK that the release actually publishes.
            // Side effect: x86/x86_64 emulators have no native libs in
            // any build — develop on ARM devices/emulators.
            if (!project.hasProperty("split-per-abi")) {
                excludes += listOf(
                    "lib/x86/**",
                    "lib/x86_64/**"
                )
            }
        }
        dex {
            useLegacyPackaging = true
        }
    }

    signingConfigs {
        create("release") {
            // Fixed, committed keystore. CI runners are ephemeral, so the
            // previous setup (release → auto-generated debug key) produced a
            // NEW random certificate on every run and Android refused updates
            // over it (INSTALL_FAILED_UPDATE_INCOMPATIBLE). This keystore is
            // committed on purpose: it is an open-source sideload continuity
            // key, not a Play Store upload key. Every release from v1.0.1 on
            // signs with it, so they install as normal in-place updates.
            // Certificate SHA-1 (register in Firebase / Google Cloud Console
            // for Google Sign-In):
            // 23:9E:49:A6:F1:00:7F:8D:2F:D7:0D:CB:57:EF:95:12:F2:FB:E5:4E
            storeFile = file("campus-trust.keystore")
            storeType = "PKCS12"
            storePassword = "android"
            keyAlias = "campustrust"
            keyPassword = "android"
        }
    }

    buildTypes {
        release {
            signingConfig = signingConfigs.getByName("release")
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}
