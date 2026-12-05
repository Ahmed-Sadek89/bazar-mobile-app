import { View } from 'react-native';
import BazarView from '../layout/BazarView';
import AuthTextContent from '../ui/shared/auth-text-content';
import NewPasswordForm from './components/new-password-form';

const NewPasswordWrapper = () => {

  return (
    <BazarView additionalContentStyle={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    }}>
      <View className='gap-y-10'>
        <AuthTextContent
          title='New Password'
          description='Create your new password, so you can login to your account.'
        />
        <NewPasswordForm />
      </View>
    </BazarView>
  );
}

export default NewPasswordWrapper
