import { View, Text, StyleSheet } from 'react-native';

interface FooterProps{
    companyName: string
}

export default function Footer(props: FooterProps){
    return(
        <View style={style.container}>
            <Text style={style.normalText}>Powered by {props.companyName}</Text>
        </View>
    )
}

const style = StyleSheet.create(
    {
        container : {
            alignItems: 'center',
            justifyContent: 'center',
            marginTop:20,
        },
        normalText: {
            fontSize: 17,
            color: 'darkgrey'
        }
    }
)