import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

interface VerificationModalProps {
  visible: boolean;
  onClose: () => void;
}

export const VerificationModal = ({ visible, onClose }: VerificationModalProps) => {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputsRef = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (visible) {
      // Reset code when modal opens
      setCode(['', '', '', '', '', '']);
      // Focus first input after a short delay to ensure modal is rendered
      setTimeout(() => inputsRef.current[0]?.focus(), 100);
    }
  }, [visible]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text.length === 1 && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }

    // Check if complete
    if (newCode.every(digit => digit !== '')) {
      router.replace('/');
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <SafeAreaView className="flex-1 bg-black/50 justify-center items-center px-6">
          <View className="bg-white w-full rounded-[32px] p-8 items-center">
            <Text className="font-poppins-bold text-[24px] text-text-primary text-center">
              Verify Your Email
            </Text>
            <Text className="font-poppins text-[16px] text-[#68728f] text-center mt-2 mb-8">
              We've sent a verification code to your email.{"\n"}Please enter it below.
            </Text>

            <View className="flex-row justify-between w-full mb-8">
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(el) => (inputsRef.current[index] = el)}
                  className="w-[48px] h-[56px] border-2 border-gray-200 rounded-xl text-center font-poppins-bold text-[20px] text-text-primary"
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                />
              ))}
            </View>

            <TouchableOpacity
              onPress={onClose}
              className="w-full h-[56px] items-center justify-center rounded-full bg-gray-100"
            >
              <Text className="font-poppins-semibold text-[16px] text-text-primary">
                Resend Code
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
};
