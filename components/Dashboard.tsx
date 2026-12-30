import { View, Text, StyleSheet } from 'react-native';

import SummaryCard from './SummaryCard';
import ActionButton from './ActionButton';
import Footer from './Footer';
import { useState } from 'react';

export default function App(){
    const [income, setIncome] = useState(25000.00);
    const [expenseTotal, setExpenseTotal] = useState(12000.00);


    const newIncome = 1000;
    const newExpense = 500;

    let incomeLabel = 'Add income (R' + newIncome + ')';  
    let expenseLabel = 'Add expense (R' + newExpense + ')';  
    
    return(
        <View style={style.container}>
            <View style={{flexDirection: 'row'}}>
                <SummaryCard
                title='Income'
                amount={income}
                color='green'
                flex={1}
                />

                <SummaryCard
                title='Expenses'
                amount={expenseTotal}
                color='red'
                flex={1}
                />
            </View>

            <View style={{flexDirection: 'row'}}>
                <SummaryCard
                    title='Profit'
                    amount={income - expenseTotal}
                    color='black'
                    flex={2}
                />
            </View>

            <View style={[{flexDirection:'row'}, {justifyContent: 'space-evenly'},{alignContent:'stretch'}]}>
                <View style={{flex:1}}>
                    <ActionButton 
                title={incomeLabel}
                textColor='white'
                backgroundColor='black'
                borderColor='black'
                borderWidth={1}
                onPress={() => setIncome(income => income + newIncome)}
                />    
                </View>

                <View style={{flex:1}}>
                    <ActionButton
                title={expenseLabel}
                backgroundColor='white'
                textColor='black'
                borderColor='grey'
                borderWidth={1}
                onPress={() => setExpenseTotal(expenseTotal => expenseTotal + newExpense)}
                />   
                </View>
            </View>
            

            <ActionButton
                title='Reset dashboard'
                backgroundColor='white'
                textColor='grey'
                borderColor='grey'
                borderWidth={1}
                onPress={() => {
                    setIncome(0);
                    setExpenseTotal(0);
                }}
                />

            
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        paddingHorizontal: 15
    }
})