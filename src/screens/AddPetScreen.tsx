import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { usePetStore } from '../store/usePetStore';
import { theme } from '../theme';
import { Camera, Image as ImageIcon } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

type FormData = {
  name: string;
  breed: string;
  age: string;
  price: string;
};

const AddPetScreen = () => {
  const navigation = useNavigation<any>();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<keyof FormData | null>(null);
  const { submitPetDetails, submissionStatus } = usePetStore();

  const handleImagePick = async (type: 'camera' | 'gallery') => {
    const options = { mediaType: 'photo' as const, includeBase64: false };
    const result = await (type === 'camera'
      ? launchCamera(options)
      : launchImageLibrary(options));

    if (result.assets && result.assets[0].uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!imageUri) {
      Alert.alert('Image Required', 'Please upload a pet image.');
      return;
    }

    const success = await submitPetDetails({
      ...data,
      age: Number(data.age),
      price: Number(data.price),
      imageUri,
    });

    if (success) {
      Alert.alert('Success', 'Pet details submitted successfully!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.goBack();
          },
        },
      ]);
      reset();
      setImageUri(null);
    } else {
      Alert.alert('Error', 'Failed to submit pet details.');
    }
  };

  return (
    <ScrollView keyboardShouldPersistTaps="handled" style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Add a New Pet</Text>

      <View style={styles.imageContainer}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.imagePreview} />
        ) : (
          <View style={styles.placeholder}>
            <ImageIcon size={48} color={theme.colors.textSecondary} />
            <Text style={styles.placeholderText}>No image selected</Text>
          </View>
        )}

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => handleImagePick('camera')}
          >
            <Camera color="#FFF" size={20} />
            <Text style={styles.btnText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => handleImagePick('gallery')}
          >
            <ImageIcon color="#FFF" size={20} />
            <Text style={styles.btnText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.label}>Pet Name</Text>
      <Controller
        control={control}
        name="name"
        rules={{
          required: 'Name is required',
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              errors.name && styles.inputError,
              focusedField === 'name' && styles.inputFocused,
            ]}
            onBlur={() => {
              onBlur();
              setFocusedField(null);
            }}
            onFocus={() => setFocusedField('name')}
            onChangeText={onChange}
            value={value}
            placeholder="e.g. Charlie"
            placeholderTextColor={theme.colors.textSecondary}
          />
        )}
      />
      {errors.name && (
        <Text style={styles.errorText}>{errors.name.message}</Text>
      )}

      <Text style={styles.label}>Breed</Text>
      <Controller
        control={control}
        name="breed"
        rules={{
          required: 'Breed is required',
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              errors.breed && styles.inputError,
              focusedField === 'breed' && styles.inputFocused,
            ]}
            onBlur={() => {
              onBlur();
              setFocusedField(null);
            }}
            onFocus={() => setFocusedField('breed')}
            onChangeText={onChange}
            value={value}
            placeholder="e.g. Golden Retriever"
            placeholderTextColor={theme.colors.textSecondary}
          />
        )}
      />
      {errors.breed && (
        <Text style={styles.errorText}>{errors.breed.message}</Text>
      )}

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={styles.label}>Age (years)</Text>
          <Controller
            control={control}
            name="age"
            rules={{
              required: 'Age is required',
              validate: value => {
                const num = Number(value);
                if (Number.isNaN(num) || num <= 0) {
                  return 'Age must be a valid positive number';
                }
                return true;
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  errors.age && styles.inputError,
                  focusedField === 'age' && styles.inputFocused,
                ]}
                onBlur={() => {
                  onBlur();
                  setFocusedField(null);
                }}
                onFocus={() => setFocusedField('age')}
                onChangeText={onChange}
                value={value}
                placeholder="2"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="numeric"
              />
            )}
          />
          {errors.age && (
            <Text style={styles.errorText}>{errors.age.message}</Text>
          )}
        </View>
        <View style={styles.half}>
          <Text style={styles.label}>Price ($)</Text>
          <Controller
            control={control}
            name="price"
            rules={{
              required: 'Price is required',
              validate: value => {
                const num = Number(value);
                if (Number.isNaN(num) || num <= 0) {
                  return 'Price must be a valid positive number';
                }
                return true;
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[
                  styles.input,
                  errors.price && styles.inputError,
                  focusedField === 'price' && styles.inputFocused,
                ]}
                onBlur={() => {
                  onBlur();
                  setFocusedField(null);
                }}
                onFocus={() => setFocusedField('price')}
                onChangeText={onChange}
                value={value}
                placeholder="150"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="numeric"
              />
            )}
          />
          {errors.price && (
            <Text style={styles.errorText}>{errors.price.message}</Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.submitButton,
          submissionStatus === 'loading' && styles.disabledButton,
        ]}
        onPress={handleSubmit(onSubmit)}
        disabled={submissionStatus === 'loading'}
      >
        {submissionStatus === 'loading' ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.submitButtonText}>Submit Pet</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.m,
  },
  title: {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.l,
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.l,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.m,
  },
  placeholder: {
    width: '100%',
    height: 200,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.m,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    marginBottom: theme.spacing.m,
  },
  placeholderText: {
    marginTop: theme.spacing.s,
    color: theme.colors.textSecondary,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.m,
  },
  iconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    gap: 6,
    ...theme.shadows.button,
  },
  btnText: {
    color: '#FFF',
    fontWeight: '600',
  },
  label: {
    ...theme.typography.body,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.s,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    minHeight: 48,
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  inputFocused: {
    borderColor: theme.colors.primary,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 12,
    marginTop: -theme.spacing.s,
    marginBottom: theme.spacing.s,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.m,
  },
  half: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: theme.colors.secondary,
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    marginTop: theme.spacing.m,
    ...theme.shadows.button,
  },
  disabledButton: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddPetScreen;
