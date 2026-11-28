// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with
// this file, You can obtain one at https://mozilla.org/MPL/2.0/.

import IngredientListing from "./IngredientListing.tsx";

interface RecipeIngredientsProps {
    ingredientCount: number;
    onAdd: () => void;
    onRemove: () => void;
}

const RecipeIngredients = ({
    ingredientCount,
    onAdd,
    onRemove,
}: RecipeIngredientsProps) => (
    <div className="ingredientFields">
        <h2>Ingredients</h2>
        <div className="container">
            {Array.from({ length: ingredientCount }, (_, index) => (
                <IngredientListing key={index + 1} id={index + 1} />
            ))}
            <div>
                <button
                    type="button"
                    onClick={onAdd}
                    className="ingredientButton">
                    Add Ingredient
                </button>
                <button
                    type="button"
                    onClick={onRemove}
                    className="ingredientButton">
                    Remove Ingredient
                </button>
            </div>
        </div>
    </div>
);

export default RecipeIngredients;
