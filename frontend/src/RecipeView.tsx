// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.

import { useState, useEffect } from "react";
import "./RecipeView.css";
import Modal from "./Modal";
import RecipeNameAndType from "./RecipeNameAndType";
import RecipeInstructions from "./RecipeInstructions";
import { Link } from "react-router-dom";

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

interface Relation {
    id: number;
    name: string;
    type: string;
}

const RecipeView = () => {
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const [recipe, setRecipe] = useState<Recipe | any>();
    const [related, setRelated] = useState<Relation[]>([]);
    const [error, setError] = useState<string>();

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [draftName, setDraftName] = useState<string>("");
    const [draftType, setDraftType] = useState<string>("");
    const [draftSteps, setDraftSteps] = useState<string>("");
    const [editError, setEditError] = useState<string>();
    const [isSaving, setIsSaving] = useState<boolean>(false);

    const urlParams = new URLSearchParams(window.location.search);
    const recipeId = urlParams.get("id");

    useEffect(() => {
        fetch(`http://localhost:8000/recipe?id=${recipeId}`)
            .then((res) => {
                if (res.ok) {
                    return res.json();
                } else {
                    throw new Error(`${res.status}`);
                }
            })
            .then((json: Recipe) => {
                setRecipe(json);
                setIsLoaded(true);
            })
            .catch((error) => {
                setError(error.message);
            });
        fetch(`http://localhost:8000/recipe/related?id=${recipeId}`)
            .then((res) => {
                if (res.ok) {
                    return res.json();
                } else {
                    throw new Error(`${res.status}`);
                }
            })
            .then((json: Relation[]) => {
                setRelated(json);
                setIsLoaded(true);
            });
    }, []);

    const openEditor = () => {
        setDraftName(recipe.name);
        setDraftType(recipe.type);
        setDraftSteps(recipe.steps);
        setEditError(undefined);
        setIsOpen(true);
    };

    const saveRecipeDetails = () => {
        setIsSaving(true);
        setEditError(undefined);

        fetch(`http://localhost:8000/recipe?id=${recipe.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: draftName,
                type: draftType,
                steps: draftSteps,
            }),
        })
            .then((response) => {
                if (!response.ok) {
                    return response.json().then((body) => {
                        throw new Error(
                            body.detail ??
                                `Request failed (${response.status})`,
                        );
                    });
                }
            })
            .then(() => {
                setRecipe((current: Recipe) => ({
                    ...current,
                    name: draftName,
                    type: draftType,
                    steps: draftSteps,
                }));
                setIsOpen(false);
            })
            .catch((saveError) => {
                setEditError(
                    saveError instanceof Error
                        ? saveError.message
                        : "Unable to save recipe",
                );
            })
            .finally(() => {
                setIsSaving(false);
            });
    };

    if (error) {
        const errorStatus = error.substring(0, 2);
        const errorCat = `https://http.cat/${errorStatus}`;
        return (
            <>
                <h1>Error Loading Recipes</h1>
                <p>{error}</p>
                <img src={errorCat} className="errorImage" />
            </>
        );
    } else if (!isLoaded) {
        return (
            <>
                <h1>Loading Recipe</h1>
            </>
        );
    } else {
        return (
            <>
                <h1>{recipe.name}</h1>
                <div className="grid">
                    <div className="instructions ">
                        <h2>Steps</h2>
                        <p>{recipe.steps}</p>
                    </div>
                    <div className="ingredients">
                        <h2>Ingredients</h2>
                        {recipe.ingredients.map((ingredient: Ingredient) => {
                            return (
                                <p key={ingredient.name} className="ingredient">
                                    {ingredient.quantity}{" "}
                                    {ingredient.quantity > 1
                                        ? ingredient.unit + "s"
                                        : ingredient.unit}{" "}
                                    {ingredient.name}
                                </p>
                            );
                        })}
                    </div>
                    <div>
                        <h3>More Recipes</h3>
                        <div className="related">
                            {!related.length ? (
                                <p>None</p>
                            ) : (
                                related.map((relation: Relation) => (
                                    <Link
                                        key={relation.id}
                                        to={{
                                            pathname: "/recipe",
                                            search: `?id=${relation.id}`,
                                        }}
                                        className="unhighlighted">
                                        <div className="relation">
                                            <p>{relation.name}</p>
                                            <p>{relation.type}</p>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                    <button onClick={openEditor} className="editButton">
                        <h3>Edit</h3>
                    </button>
                </div>
                <Modal
                    isOpen={isOpen}
                    children={
                        <form action={saveRecipeDetails}>
                            <RecipeNameAndType
                                name={draftName}
                                type={draftType}
                                onNameChange={setDraftName}
                                onTypeChange={setDraftType}
                            />
                            <RecipeInstructions
                                steps={draftSteps}
                                onStepsChange={setDraftSteps}
                            />
                            {editError && <p role="alert">{editError}</p>}
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                disabled={isSaving}>
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSaving || draftName.trim() === ""}>
                                {isSaving ? "Saving..." : "Save"}
                            </button>
                        </form>
                    }
                />
            </>
        );
    }
};

export default RecipeView;
