#import <React/RCTBridgeModule.h>
#import "RCTNativeAppVersion.h"

@implementation RCTNativeAppVersion

RCT_EXPORT_MODULE()

- (NSString *)getVersion {
    NSString *version = [NSBundle mainBundle].infoDictionary[@"CFBundleShortVersionString"];
    if (!version) {
        @throw [NSException
            exceptionWithName:@"AppVersionError"
            reason:@"CFBundleShortVersionString not found in Info.plist"
            userInfo:nil];
    }
    return version;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeAppVersionSpecJSI>(params);
}

@end