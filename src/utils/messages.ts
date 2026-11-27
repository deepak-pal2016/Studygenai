import Toast from 'react-native-toast-message';

type Toasttpe = 'success' | 'error' | 'info';

interface Apptoasttype {
    type:Toasttpe;
    title:String;
    message:String;
}

export const showToast = ({
    type,
    title,
    message
}:Apptoasttype) => {
    Toast.show({type, text1:title,text2:message, position:'top',topOffset:100,visibilityTime:4000})
}