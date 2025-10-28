import Dish from '../util/dishSchema.mjs';

async function createDish(args) {
    try {
        const dishInput = args.dish;
        const newDish = new Dish(dishInput);
        return await newDish.save();
    } catch (error) {
        throw new Error('Error creating dish: ' + error.message);
    }
}

async function getAll() {
    try {
        return await Dish.find({});
    } catch (error) {
        throw new Error('Error fetching dishes: ' + error.message);
    }
}

async function getById(args) {
    try {
        const id = args.id;
        const dish = await Dish.findOne({ idDish: id });
        if (!dish) {
            throw new Error(`Dish with id ${id} not found`);
        }
        return dish;
    } catch (error) {
        throw new Error('Error fetching dish: ' + error.message);
    }
}

async function getBetweenCalories(args) {
    try {
        const minCalories = args.minCalories;
        const maxCalories = args.maxCalories;
        return await Dish.find({ 
            calories: { 
                $gt: minCalories, 
                $lt: maxCalories 
            } 
        });
    } catch (error) {
        throw new Error('Error fetching dishes by calories: ' + error.message);
    }
}

async function updateDish(args) {
    try {
        const id = args.id;
        const dishInput = args.dish;

        const updatedDish = await Dish.findOneAndUpdate(
            { idDish: id },
            { $set: dishInput },
            { new: true, runValidators: true }
        );

        if (!updatedDish) {
            throw new Error(`Dish with id ${id} not found`);
        }

        return updatedDish;
    } catch (error) {
        throw new Error('Error updating dish: ' + error.message);
    }
}

async function deleteDish(args) {
    try {
        const id = args.id;
        const deletedDish = await Dish.findOneAndDelete({ idDish: id });
        
        if (!deletedDish) {
            throw new Error(`Dish with id ${id} not found`);
        }
        
        return deletedDish;
    } catch (error) {
        throw new Error('Error deleting dish: ' + error.message);
    }
}

export {createDish, getAll, getById, getBetweenCalories, updateDish, deleteDish};