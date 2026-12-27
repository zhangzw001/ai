#!/bin/bash
set -eu
B=sdk/android-15
J=sdk/android-35/android.jar
mkdir -p build
java -jar sdk/ecj.jar -1.8 -proc:none -bootclasspath "$J" -d build Flight.java
"$B/d8" --lib "$J" --min-api 26 --output build build/studio/seabreeze/paperflight/*.class
"$B/aapt" package -f -M AndroidManifest.xml -S res -A game -I "$J" -F build/raw.apk
(cd build && zip -q raw.apk classes.dex)
"$B/zipalign" -f 4 build/raw.apk build/aligned.apk
"$B/apksigner" sign --ks "$KEYSTORE" --ks-pass env:STOREPASS --out PaperFlight.apk build/aligned.apk
"$B/apksigner" verify --verbose PaperFlight.apk
"$B/aapt" dump badging PaperFlight.apk|head
