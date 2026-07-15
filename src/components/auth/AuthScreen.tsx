import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ImageBackground, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '@/constants/images';
import { useRouter } from 'expo-router';
import { VerificationModal } from './VerificationModal';

interface AuthScreenProps {
  type: 'signup' | 'signin';
  title: string;
  subtitle: string;
  buttonText: string;
  footerText: string;
  footerLink: string;
  onFooterPress: () => void;
}

export const AuthScreen = ({
  type,
  title,
  subtitle,
  buttonText,
  footerText,
  footerLink,
  onFooterPress,
}: AuthScreenProps) => {
  const [email, setEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  const handlePrimaryAction = () => {
    if (!email) return;
    setModalVisible(true);
  };

  return (
    <View className="flex-1">
      <ImageBackground
        source={images.authHouseScreen}
        className="flex-1"
        resizeMode="cover"
      >
        <SafeAreaView className="flex-1 justify-end">
          <View className="bg-white rounded-t-[40px] p-8 pt-12 min-h-[50%] shadow-lg">
            <Text className="font-poppins-bold text-[32px] text-text-primary text-center">
              {title}
            </Text>
            <Text className="font-poppins text-[16px] text-[#68728f] text-center mt-2 mb-8">
              {subtitle}
            </Text>

            <View className="gap-y-4 mb-8">
              <View>
                <Text className="font-poppins-semibold text-[14px] text-text-primary mb-2 ml-1">
                  Email Address
                </Text>
                <TextInput
                  className="h-[56px] px-4 rounded-2xl bg-gray-100 font-poppins text-[16px] text-text-primary"
                  placeholder="example@email.com"
                  placeholderTextColor="#9ca3af"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <Text className="font-poppins-medium text-[14px] text-text-primary text-center mb-4">
              Or continue with
            </Text>

            <View className="flex-row justify-center gap-x-4 mb-8">
              <TouchableOpacity
                className="w-[56px] h-[56px] bg-white border border-gray-200 rounded-full items-center justify-center"
                onPress={() => setModalVisible(true)}
              >
                <Image
                  source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png' }}
                  className="w-6 h-6"
                />
              </TouchableOpacity>
              <TouchableOpacity
                className="w-[56px] h-[56px] bg-white border border-gray-200 rounded-full items-center justify-center"
                onPress={() => setModalVisible(true)}
              >
                <Image
                  source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/800px-Apple_logo_black.svg.png' }}
                  className="w-6 h-6"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              className="h-[60px] bg-lingua-deep-purple rounded-full items-center justify-center shadow-md"
              onPress={handlePrimaryAction}
            >
              <Text className="font-poppins-semibold text-[18px] text-white">
                {buttonText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onFooterPress}
              className="mt-6 items-center justify-center"
            >
              <Text className="font-poppins text-[14px] text-[#68728f]">
                {footerText} <Text className="font-poppins-bold text-lingua-deep-purple">{footerLink}</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <VerificationModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
};
