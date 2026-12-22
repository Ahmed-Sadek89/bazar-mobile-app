import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useColorScheme } from 'nativewind';
import { Image, Platform, Text, View } from 'react-native';


export function SocialConnections({ role = "signin" }: { role?: "signin" | "signup" }) {
  const { colorScheme } = useColorScheme();
  const SOCIAL_CONNECTION_STRATEGIES = [
    {
      type: 'oauth_google',
      source: { uri: 'https://img.clerk.com/static/google.png?width=160' },
      text: `Sign ${role === "signin" ? "in" : "up"} with Google`,
      useTint: false,
    },
    {
      type: 'oauth_apple',
      source: { uri: 'https://img.clerk.com/static/apple.png?width=160' },
      text: `Sign ${role === "signin" ? "in" : "up"} with Apple`,
      useTint: true,
    }
  ];

  return (
    <View className="gap-y-4  ">
      {SOCIAL_CONNECTION_STRATEGIES.map((strategy) => {
        return (
          <View key={strategy.type}>
            <Button
              variant="secondary"
              size="md"
              className="rounded-full bg-transparent border border-gray-200"
              onPress={() => {
                // TODO: Authenticate with social provider and navigate to protected screen if successful
              }}>
              <Image
                className={cn('size-4', strategy.useTint && Platform.select({ web: 'dark:invert' }))}
                tintColor={Platform.select({
                  native: strategy.useTint ? (colorScheme === 'dark' ? 'white' : 'black') : undefined,
                })}
                source={strategy.source}
              />
              <Text className='body-16-Medium text-gray-900'>{strategy.text}</Text>
            </Button>
          </View>
        );
      })}
    </View>
  );
}
