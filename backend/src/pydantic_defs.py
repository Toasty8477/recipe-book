# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at https://mozilla.org/MPL/2.0/.

from pydantic import BaseModel

class IngredientModel(BaseModel):
    name: str
    type: str
    quantity: float | None
    unit: str | None

class RecipeModel(BaseModel):
    name: str
    type: str
    steps: str
    ingredients: list[IngredientModel]

class RecipeDetailsModel(BaseModel):
    name: str
    type: str
    steps: str