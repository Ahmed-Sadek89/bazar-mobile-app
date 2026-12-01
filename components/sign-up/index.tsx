import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { Pressable, View } from 'react-native';
import BazarView from '../layout/BazarView';
import AuthTextContent from '../ui/shared/auth-text-content';
import { router } from 'expo-router';
import { SocialConnections } from '../ui/shared/social-connections';
import SignUpForm from './components/sign-up-form';

const SignUpWrapper = () => {

  return (
    <BazarView extraTopPadding={66}>
      <View className='gap-y-6'>
        <AuthTextContent
          title='Sign Up'
          description='Create account and choose favorite menu'
        />
        <View className="gap-6">
          <SignUpForm />
          <View className="justify-center items-center flex-row">
            <Text className='body-16-Medium text-gray-500'>Have an account?{' '}</Text>
            <Pressable
              onPress={() => router.push('/signin')}>
              <Text className='body-16-Medium text-primary-500 underline'>Sign in</Text>
            </Pressable>
          </View>
          <View className="flex-row items-center">
            <Separator className="flex-1" />
            <Text className="body-16-Medium text-gray-500 px-4">or</Text>
            <Separator className="flex-1" />
          </View>
          <SocialConnections role="signup" />
        </View>
      </View>
    </BazarView>
  );
}

export default SignUpWrapper
