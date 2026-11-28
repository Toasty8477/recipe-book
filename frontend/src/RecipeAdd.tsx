// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RecipeNameAndType from "./RecipeNameAndType.tsx";
import RecipeInstructions from "./RecipeInstructions.tsx";
import RecipeIngredients from "./RecipeIngredients.tsx";
import "./RecipeAdd.css";

interface Ingredient {
    name: string;
    type: string;
    quantity: number;
    unit: string;
}

interface Recipe {
    id: number;
    name: string;
    type: string;
    steps: string;
    ingredients: Ingredient[];
}

interface CreatedResponse {
    message: string;
    recipe: Recipe;
}

interface OkResponse {
    message: string;
    id: number;
}

const RecipeAdd = () => {
    const navigate = useNavigate();
    const [ingredientCount, setIngredientCount] = useState<number>(1);
    const [name, setName] = useState<string>("");
    const [type, setType] = useState<string>("");
    const [steps, setSteps] = useState<string>("Step 1.");

    const addIngredientListing = () => {
        setIngredientCount((current) => current + 1);
    };

    const removeIngredientListing = () => {
        if (ingredientCount > 1) {
            setIngredientCount((current) => current - 1);
        }
    };

    const handleForm = (formData: FormData) => {
        for (const pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        const ingredients = [];

        for (var i = 0; i < ingredientCount; i++) {
            ingredients.push({
                name: formData.get("ingredient" + (i + 1) + "Name"),
                type: "none",
                quantity: formData.get("ingredient" + (i + 1) + "Quantity"),
                unit: formData.get("ingredient" + (i + 1) + "Unit"),
            });
        }

        const requestBody = {
            name: formData.get("name"),
            type: formData.get("type"),
            steps: formData.get("steps"),
            ingredients: ingredients,
        };

        console.log(requestBody);

        fetch("http://localhost:8000/recipe", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        })
            .then((res) => {
                if (res.status == 201 || res.status == 200) {
                    return res.json();
                } else {
                    console.log(res.json());
                    throw new Error(`${res.status}`);
                }
            })
            .then((json: CreatedResponse | OkResponse) => {
                if (
                    json.message === "Recipe with the same name already exists"
                ) {
                    navigate({
                        pathname: "/recipe",
                        search: `?id=${(json as OkResponse).id}`,
                    });
                } else {
                    navigate({
                        pathname: "/recipe",
                        search: `?id=${(json as CreatedResponse).recipe.id}`,
                    });
                }
            })
            .catch((err) => {
                console.error(err);
                console.log(err.json());
            });
    };

    return (
        <>
            <h1>Add Recipe</h1>
            <form action={handleForm}>
                <div className="recipeAddGrid">
                    <div className="recipeFields">
                        <h2>Recipe Details</h2>
                        <RecipeNameAndType
                            name={name}
                            type={type}
                            onNameChange={setName}
                            onTypeChange={setType}
                        />
                        <RecipeInstructions
                            steps={steps}
                            onStepsChange={setSteps}
                        />
                    </div>
                    <RecipeIngredients
                        ingredientCount={ingredientCount}
                        onAdd={addIngredientListing}
                        onRemove={removeIngredientListing}
                    />
                    <div className="formButtons">
                        <Link to="/" className="no">
                            <button type="button" className="cancelButton">
                                Cancel
                            </button>
                        </Link>
                        <input
                            className="submitButton"
                            type="submit"
                            value="Submit"
                        />
                    </div>
                </div>
            </form>
        </>
    );
};

export default RecipeAdd;
