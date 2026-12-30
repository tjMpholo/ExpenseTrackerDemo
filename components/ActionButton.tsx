import { TouchableOpacity, StyleSheet, Text } from "react-native";

interface ActionButtonProps{
    title: string
    textColor: string,
    backgroundColor: string,
    borderColor:string,
    borderWidth:number,
    onPress: () => void
}

export default function ActionButton(props: ActionButtonProps){
    return(
        <>
        <TouchableOpacity onPress={props.onPress} style={[style.button, {backgroundColor : props.backgroundColor},{borderWidth: props.borderWidth}, {borderColor: props.borderColor}]}
        >
            <Text style={[style.textLabel, {color: props.textColor}]}>
                {props.title}
            </Text>
        </TouchableOpacity>
        </>
    )
}

const style = StyleSheet.create({
    button: {
        borderRadius: 30,
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
        marginTop: 10,
    },
    textLabel:{
        fontWeight:500,
        fontSize:20,
        borderRadius: 12
    }
})