package com.restaurantlist.appversion

import com.restaurantlist.appversion.NativeAppVersionSpec
import com.facebook.react.bridge.ReactApplicationContext

class NativeAppVersionModule(reactContext: ReactApplicationContext) :
    NativeAppVersionSpec(reactContext) {

    override fun getName(): String = NAME

    override fun getVersion(): String =
        reactApplicationContext.packageManager
            .getPackageInfo(reactApplicationContext.packageName, 0)
            .versionName
            ?: throw RuntimeException("versionName is null in AndroidManifest")

    companion object {
        const val NAME = "NativeAppVersion"
    }
}