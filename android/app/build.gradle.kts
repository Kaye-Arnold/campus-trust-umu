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

        // Ship only arm64-v8a. The universal APK previously bundled three ABI
        // slices (arm64-v8a, armeabi-v7a, x86_64), tripling the native
        // payload (libflutter.so + libapp.so each). arm64-v8a covers
        // virtually every Android device sold since ~2017; x86_64 is
        // emulator-only and armeabi-v7a only ancient 32-bit handsets.
        // Cuts the release APK to roughly a third of its previous size.
        ndk {
            abiFilters += listOf("arm64-v8a")
        }
    }

    // Compress native libraries and dex inside the APK. Modern AGP stores
    // .so files uncompressed (page-aligned for direct mmap), which inflates
    // the raw APK file — good for Play Store delivery, wasteful for direct
    // sideload downloads from GitHub Releases. Legacy packaging keeps the
    // download small; the installer extracts the libraries on device.
    packaging {
        jniLibs {
            useLegacyPackaging = true
        }
        dex {
            useLegacyPackaging = true
        }
    }

    buildTypes {
        release {
            // TODO: Add your own signing config for the release build.
            // Signing with the debug keys for now, so `flutter run --release` works.
            signingConfig = signingConfigs.getByName("debug")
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
