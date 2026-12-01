import { Text as BazarText } from '@/components/ui/text'

interface IErrorText {
    error: string | undefined
}

const ErrorText = ({ error }: IErrorText) => {
    return (
        <BazarText className="body-14-Regular text-rose-500">{error || ''}</BazarText>
    )
}

export default ErrorText