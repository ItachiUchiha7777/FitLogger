import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { Text, Button, Card, IconButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const { width } = Dimensions.get('window');

const ACCENT = '#4ECDC4';
const ACCENT_LIGHT = '#4ECDC415';

const bodyParts = [
  { id: 'front',        name: 'Front',          icon: 'human',                    color: '#4ECDC4', instructions: 'Stand straight, arms slightly away from body' },
  { id: 'back',         name: 'Back',            icon: 'human-handsup',            color: '#FF6B6B', instructions: 'Stand straight, show back muscles' },
  { id: 'side',         name: 'Side',            icon: 'human-male',               color: '#FFD166', instructions: 'Side pose, show profile' },
  { id: 'chest',        name: 'Chest',           icon: 'arm-flex',                 color: '#95E1D3', instructions: 'Flex chest, hands on hips' },
  { id: 'back_muscles', name: 'Back Muscles',    icon: 'weight-lifter',            color: '#6C63FF', instructions: 'Show back, double bicep pose' },
  { id: 'biceps',       name: 'Biceps',          icon: 'arm-flex-outline',         color: '#FF8E53', instructions: 'Show bicep pose' },
  { id: 'triceps',      name: 'Triceps',         icon: 'arm-flex',                 color: '#4CAF50', instructions: 'Show tricep extension' },
  { id: 'shoulders',    name: 'Shoulders',       icon: 'arm-flex-outline',         color: '#9C27B0', instructions: 'Show shoulder width' },
  { id: 'abs',          name: 'Abs',             icon: 'human-male-height',        color: '#F06292', instructions: 'Show core, flex abs' },
  { id: 'quads',        name: 'Quads',           icon: 'run',                      color: '#4ECDC4', instructions: 'Show front thigh muscles' },
  { id: 'hamstrings',   name: 'Hamstrings',      icon: 'run-fast',                 color: '#FFD166', instructions: 'Show back of thighs' },
  { id: 'calves',       name: 'Calves',          icon: 'human-running',            color: '#26C6DA', instructions: 'Show calf muscles' },
];

const STEPS = [
  { id: 1, label: 'Select' },
  { id: 2, label: 'Capture' },
  { id: 3, label: 'Review' },
];

export default function BodyCaptureScreen({ navigation }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedPart, setSelectedPart] = useState(null);
  const [capturedImages, setCapturedImages] = useState({});

  // ─── Step 1 helpers ───────────────────────────────────────────────
  const handleSelectPart = (part) => {
    setSelectedPart(part);
    setCurrentStep(2);
  };

  // ─── Step 2 helpers ───────────────────────────────────────────────
  const pickSource = () => {
    Alert.alert('Add Photo', 'Choose a source', [
      { text: 'Camera',  onPress: openCamera  },
      { text: 'Gallery', onPress: openGallery },
      { text: 'Cancel',  style: 'cancel'      },
    ]);
  };

  const imageOptions = {
    mediaType: 'photo',
    quality: 0.85,
    maxWidth: 1400,
    maxHeight: 1400,
    saveToPhotos: false,
    includeBase64: false,
  };

  const openCamera = () => {
    launchCamera(imageOptions, handleResponse);
  };

  const openGallery = () => {
    launchImageLibrary(imageOptions, handleResponse);
  };

  const handleResponse = (response) => {
    if (response.didCancel) return;
    if (response.errorCode) {
      Alert.alert('Error', response.errorMessage || 'Could not access media.');
      return;
    }
    const asset = response.assets?.[0];
    if (!asset?.uri) return;

    setCapturedImages((prev) => ({
      ...prev,
      [selectedPart.id]: {
        uri: asset.uri,
        timestamp: new Date().toISOString(),
        bodyPart: selectedPart,
      },
    }));
  };

  const confirmPhoto = () => setCurrentStep(3);

  // ─── Step 3 helpers ───────────────────────────────────────────────
  const retakePhoto = (partId) => {
    const part = bodyParts.find((p) => p.id === partId);
    setSelectedPart(part);
    setCurrentStep(2);
  };

  const deletePhoto = (partId) => {
    Alert.alert('Delete Photo', 'Remove this photo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          setCapturedImages((prev) => {
            const next = { ...prev };
            delete next[partId];
            return next;
          }),
      },
    ]);
  };

  const saveAll = () => {
    const count = Object.keys(capturedImages).length;
    if (count === 0) {
      Alert.alert('No Photos', 'Capture at least one photo before saving.');
      return;
    }
    Alert.alert('Save Progress', `Save ${count} photo${count > 1 ? 's' : ''} to your progress log?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Save',
        onPress: () => {
          // TODO: persist photos to your backend / local DB here
          Alert.alert('Saved!', 'Your progress photos have been saved.');
          navigation?.goBack?.();
        },
      },
    ]);
  };

  // ─── Shared UI ────────────────────────────────────────────────────
  const StepIndicator = () => (
    <View style={styles.stepRow}>
      {STEPS.map((s, i) => (
        <React.Fragment key={s.id}>
          <TouchableOpacity
            style={styles.stepItem}
            onPress={() => {
              if (s.id < currentStep) setCurrentStep(s.id);
            }}
          >
            <View
              style={[
                styles.stepCircle,
                s.id < currentStep  && styles.stepDone,
                s.id === currentStep && styles.stepActive,
              ]}
            >
              {s.id < currentStep ? (
                <Icon name="check" size={14} color="#fff" />
              ) : (
                <Text style={[styles.stepNum, s.id === currentStep && styles.stepNumActive]}>
                  {s.id}
                </Text>
              )}
            </View>
            <Text style={[styles.stepLabel, s.id === currentStep && styles.stepLabelActive]}>
              {s.label}
            </Text>
          </TouchableOpacity>
          {i < STEPS.length - 1 && (
            <View style={[styles.stepLine, s.id < currentStep && styles.stepLineDone]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );

  const currentImage = selectedPart ? capturedImages[selectedPart.id] : null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={22} onPress={() => navigation?.goBack?.()} />
        <Text style={styles.headerTitle}>Progress Photos</Text>
        <View style={{ width: 40 }} />
      </View>

      <StepIndicator />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >

        {/* ── STEP 1: Select body part ── */}
        {currentStep === 1 && (
          <View>
            <Text style={styles.sectionTitle}>Select Body Part</Text>
            <Text style={styles.sectionSub}>Tap the area you want to photograph</Text>

            <View style={styles.grid}>
              {bodyParts.map((part) => (
                <TouchableOpacity
                  key={part.id}
                  style={[
                    styles.partCard,
                    { borderColor: capturedImages[part.id] ? part.color : '#eee' },
                  ]}
                  onPress={() => handleSelectPart(part)}
                  activeOpacity={0.75}
                >
                  {capturedImages[part.id] && (
                    <View style={[styles.doneBadge, { backgroundColor: part.color }]}>
                      <Icon name="check" size={10} color="#fff" />
                    </View>
                  )}
                  <View style={[styles.partIconWrap, { backgroundColor: part.color + '18' }]}>
                    <Icon name={part.icon} size={26} color={part.color} />
                  </View>
                  <Text style={styles.partName}>{part.name}</Text>
                  <Text style={styles.partSub} numberOfLines={2}>{part.instructions}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {Object.keys(capturedImages).length > 0 && (
              <Button
                mode="contained"
                icon="eye"
                onPress={() => setCurrentStep(3)}
                style={styles.reviewBtn}
                contentStyle={styles.reviewBtnContent}
                labelStyle={{ color: '#fff', fontWeight: '700', fontSize: 15 }}
              >
                Review {Object.keys(capturedImages).length} Photo{Object.keys(capturedImages).length > 1 ? 's' : ''}
              </Button>
            )}
          </View>
        )}

        {/* ── STEP 2: Capture ── */}
        {currentStep === 2 && selectedPart && (
          <View>
            <Text style={styles.sectionTitle}>{selectedPart.name}</Text>
            <Text style={styles.sectionSub}>{selectedPart.instructions}</Text>

            {/* Preview / placeholder */}
            <TouchableOpacity
              style={styles.previewBox}
              onPress={pickSource}
              activeOpacity={0.85}
            >
              {currentImage ? (
                <Image source={{ uri: currentImage.uri }} style={styles.previewImg} />
              ) : (
                <View style={styles.previewEmpty}>
                  <View style={[styles.cameraCircle, { backgroundColor: selectedPart.color + '20' }]}>
                    <Icon name="camera-plus" size={38} color={selectedPart.color} />
                  </View>
                  <Text style={styles.previewHint}>Tap to open camera or gallery</Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Tips */}
            <View style={styles.tipsRow}>
              {['Good lighting', 'Eye-level angle', 'Full area visible'].map((t) => (
                <View key={t} style={styles.tipChip}>
                  <Icon name="check-circle-outline" size={13} color={ACCENT} />
                  <Text style={styles.tipChipText}>{t}</Text>
                </View>
              ))}
            </View>

            {/* Actions */}
            <View style={styles.captureActions}>
              <Button
                mode="outlined"
                icon="camera"
                onPress={pickSource}
                style={[styles.halfBtn, { borderColor: selectedPart.color }]}
                labelStyle={{ color: selectedPart.color }}
              >
                {currentImage ? 'Retake' : 'Take Photo'}
              </Button>

              <Button
                mode="contained"
                icon="check"
                onPress={confirmPhoto}
                disabled={!currentImage}
                style={[styles.halfBtn, { backgroundColor: currentImage ? selectedPart.color : '#ccc' }]}
                labelStyle={{ color: '#fff' }}
              >
                Use Photo
              </Button>
            </View>

            <Button
              mode="text"
              onPress={() => setCurrentStep(1)}
              labelStyle={{ color: '#999' }}
            >
              ← Back to body parts
            </Button>
          </View>
        )}

        {/* ── STEP 3: Review ── */}
        {currentStep === 3 && (
          <View>
            <Text style={styles.sectionTitle}>Review Photos</Text>
            <Text style={styles.sectionSub}>
              {Object.keys(capturedImages).length === 0
                ? 'No photos yet — go back to capture some.'
                : `${Object.keys(capturedImages).length} photo${Object.keys(capturedImages).length > 1 ? 's' : ''} ready to save`}
            </Text>

            {Object.entries(capturedImages).map(([key, img]) => (
              <Card key={key} style={styles.reviewCard}>
                <Image source={{ uri: img.uri }} style={styles.reviewImg} />
                <View style={styles.reviewMeta}>
                  <View style={[styles.reviewIconWrap, { backgroundColor: img.bodyPart.color + '18' }]}>
                    <Icon name={img.bodyPart.icon} size={18} color={img.bodyPart.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reviewName}>{img.bodyPart.name}</Text>
                    <Text style={styles.reviewTime}>
                      {new Date(img.timestamp).toLocaleString(undefined, {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                    </Text>
                  </View>
                  <IconButton
                    icon="pencil"
                    size={18}
                    iconColor={ACCENT}
                    onPress={() => retakePhoto(key)}
                  />
                  <IconButton
                    icon="trash-can-outline"
                    size={18}
                    iconColor="#FF6B6B"
                    onPress={() => deletePhoto(key)}
                  />
                </View>
              </Card>
            ))}

            <View style={styles.reviewActions}>
              <Button
                mode="outlined"
                icon="plus"
                onPress={() => setCurrentStep(1)}
                style={[styles.halfBtn, { borderColor: ACCENT }]}
                labelStyle={{ color: ACCENT }}
              >
                Add More
              </Button>
              <Button
                mode="contained"
                icon="content-save"
                onPress={saveAll}
                disabled={Object.keys(capturedImages).length === 0}
                style={[styles.halfBtn, {
                  backgroundColor: Object.keys(capturedImages).length ? ACCENT : '#ccc',
                }]}
                labelStyle={{ color: '#fff' }}
              >
                Save All
              </Button>
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const CARD_W = (width - 48) / 2;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f7f8fa',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
    letterSpacing: 0.3,
  },

  // Step indicator
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  stepItem: {
    alignItems: 'center',
    width: 64,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepDone:   { backgroundColor: ACCENT },
  stepActive: { backgroundColor: '#fff', borderWidth: 2, borderColor: ACCENT },
  stepNum: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
  },
  stepNumActive: { color: ACCENT },
  stepLabel: {
    fontSize: 11,
    color: '#aaa',
    fontWeight: '500',
  },
  stepLabelActive: { color: ACCENT, fontWeight: '700' },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#eee',
    marginBottom: 18,
    marginHorizontal: 4,
  },
  stepLineDone: { backgroundColor: ACCENT },

  // Scroll
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  sectionSub: {
    fontSize: 13,
    color: '#888',
    marginBottom: 20,
  },

  // Body part grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  partCard: {
    width: CARD_W,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1.5,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  doneBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  partIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  partName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 3,
  },
  partSub: {
    fontSize: 11,
    color: '#aaa',
    lineHeight: 15,
  },

  reviewBtn: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    marginTop: 4,
    marginBottom: 8,
  },
  reviewBtnContent: {
    paddingVertical: 6,
  },

  // Preview
  previewBox: {
    height: 340,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  previewImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  previewEmpty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#e8e8e8',
    borderStyle: 'dashed',
    borderRadius: 20,
    gap: 12,
  },
  cameraCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewHint: {
    fontSize: 14,
    color: '#bbb',
    fontWeight: '500',
  },

  // Tips row
  tipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  tipChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT_LIGHT,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  tipChipText: {
    fontSize: 12,
    color: ACCENT,
    fontWeight: '600',
  },

  // Capture actions
  captureActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  halfBtn: {
    flex: 1,
    borderRadius: 12,
  },

  // Review cards
  reviewCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    backgroundColor: '#fff',
  },
  reviewImg: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  reviewMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  reviewIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  reviewTime: {
    fontSize: 11,
    color: '#aaa',
    marginTop: 1,
  },

  reviewActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
});