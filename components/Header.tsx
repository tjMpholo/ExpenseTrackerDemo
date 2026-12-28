import { View, Text, StyleSheet } from 'react-native'

interface HeaderProps{
    heading: string,
    subHeading: string
}

export default function Header(props: HeaderProps){
    return(
        <View style={style.container}>
            <Text style={style.heading}>{props.heading}</Text>
            <Text style={style.normalText}>{props.subHeading}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container : {
        paddingTop: 30,
        paddingStart: 20,
        paddingBottom: 20,
        backgroundColor: '#6495ED',
    },
    heading : {
        fontSize : 30,
        color: 'white'
    },
    normalText: {
        color: 'white',
        fontSize : 18,
    }
})