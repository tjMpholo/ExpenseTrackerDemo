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
            <SummaryCard
                title='Income'
                amount={income}
                color='green'
            />

            <SummaryCard
                title='Expenses'
                amount={expenseTotal}
                color='red'
                />

            <SummaryCard
                title='Profit'
                amount={income - expenseTotal}
                color='black'
                />

            <ActionButton 
                title={incomeLabel}
                textColor='white'
                backgroundColor='black'
                borderColor='black'
                borderWidth={1}
                onPress={() => setIncome(income => income + newIncome)}
            />

            <ActionButton
                title={expenseLabel}
                backgroundColor='white'
                textColor='black'
                borderColor='grey'
                borderWidth={1}
                onPress={() => setExpenseTotal(expenseTotal => expenseTotal + newExpense)}
                />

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