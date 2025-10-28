import express from 'express'
import { graphqlHTTP } from 'express-graphql'
import { buildSchema } from 'graphql'
import connectDB from './util/data.mjs'

import {createDish, getAll, getById, getBetweenCalories, updateDish, deleteDish} from './resolvers/resolver.mjs'

connectDB();

const app = new express()

const PORT = 3200

const schema = buildSchema(`
    type Query{
        dishes:[Dish]
        findById(id:String!):Dish
        getBetweenCalories(minCalories:Int!, maxCalories:Int!):[Dish]
    },
    type Dish{
        _id: ID
        idDish: String
        name: String
        calories: Int
        isVegetarian: Boolean
        value: Int
        comments: String
    },
    input DishInput{
        idDish: String
        name: String
        calories: Int
        isVegetarian: Boolean
        value: Int
        comments: String
    },
    type Mutation{
        createDish(dish:DishInput!):Dish
        updateDish(id:String!, dish:DishInput!):Dish
        deleteDish(id:String!):Dish
    }
`)

const root = {
    createDish :  createDish,
    dishes : getAll,
    findById : getById,
    getBetweenCalories : getBetweenCalories,
    updateDish : updateDish,
    deleteDish : deleteDish
}

app.use('',graphqlHTTP({
    schema : schema,
    rootValue : root,
    graphiql : true
}))

app.listen(PORT,()=>console.log(`Server Ready at PORT ${PORT}`))