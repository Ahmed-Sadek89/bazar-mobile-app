import { SocialConnections } from '@/components/sign-in/components/social-connections';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { Pressable, View } from 'react-native';
import BazarView from '../layout/BazarView';
import AuthTextContent from '../ui/shared/auth-text-content';
import { router } from 'expo-router';
import SigninForm from './components/sign-in-form';

const SignInWrapper = () => {

  return (
    <BazarView extraTopPadding={66}>
      <View className='gap-y-6'>
        <AuthTextContent
          title='Welcome Back 👋'
          description='Sign to your account'
        />
        <View className="gap-6">
          <SigninForm />
          <View className="justify-center items-center flex-row">
            <Text className='body-16-Medium text-gray-500'>Don&apos;t have an account?{' '}</Text>
            <Pressable
              onPress={() => router.push('/signup')}>
              <Text className='body-16-Medium text-primary-500 underline'>Sign up</Text>
            </Pressable>
          </View>
          <View className="flex-row items-center">
            <Separator className="flex-1" />
            <Text className="body-16-Medium text-gray-500 px-4">or</Text>
            <Separator className="flex-1" />
          </View>
          <SocialConnections />
        </View>
      </View>
    </BazarView>
  );
}

export default SignInWrapper
