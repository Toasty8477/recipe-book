// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with
// this file, You can obtain one at https://mozilla.org/MPL/2.0/.

interface RecipeNameAndTypeProps {
    name: string;
    type: string;
    onNameChange: (name: string) => void;
    onTypeChange: (type: string) => void;
}

const RecipeNameAndType = ({
    name,
    type,
    onNameChange,
    onTypeChange,
}: RecipeNameAndTypeProps) => (
    <div className="details container">
        <div className="formField">
            <label>Recipe Name</label>
            <input
                type="text"
                name="name"
                value={name}
                onChange={(event) => onNameChange(event.target.value)}
            />
        </div>
        <div className="formField">
            <label>Type</label>
            <select
                name="type"
                value={type}
                onChange={(event) => onTypeChange(event.target.value)}>
                <option value="Main">Main</option>
                <option value="Side">Side</option>
                <option value="Dessert">Dessert</option>
            </select>
        </div>
    </div>
);

export default RecipeNameAndType;
