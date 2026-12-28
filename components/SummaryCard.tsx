import { View, Text, StyleSheet } from "react-native";

interface SummaryCardProps{
    title: string,
    amount: number,
    color: string
}

export default function SummaryCard(props: SummaryCardProps){
    return(
        <View style={style.card}>
                        <Text style={style.normalText}>{props.title}</Text>
                        <Text style={[style.amountText, {color: props.color}]}>{formatter.format(props.amount)}</Text>
                    </View>
    )
}

const formatter = new Intl.NumberFormat('en-ZA', {
  style: 'currency',
  currency: 'ZAR',
});

const style = StyleSheet.create(
    {
       card : {
       marginTop: 20,
       paddingTop: 10,
       paddingBottom: 10,
       paddingStart: 10,
       backgroundColor: '#ffffff',
       borderWidth: 1,
       borderColor: '#e4e4e7',
       borderRadius:12,
       width: '100%',
       elevation: 4,
       shadowColor: '#000',
       shadowOffset: { width: 0, height: 2 },
       shadowOpacity: 0.08,
       shadowRadius: 8,
    },
    normalText: {
        color : '#808080',
        fontSize: 20
    },
    amountText: {
        color: 'green',
        fontSize: 25,
        fontWeight: '500'
    }
    }
)