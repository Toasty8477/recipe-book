// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with
// this file, You can obtain one at https://mozilla.org/MPL/2.0/.

interface RecipeInstructionsProps {
    steps: string;
    onStepsChange: (steps: string) => void;
}

const RecipeInstructions = ({
    steps,
    onStepsChange,
}: RecipeInstructionsProps) => (
    <div className="container">
        <div className="formField">
            <label>Recipe Instructions</label>
            <textarea
                name="steps"
                value={steps}
                rows={20}
                onChange={(event) => onStepsChange(event.target.value)}
            />
        </div>
    </div>
);

export default RecipeInstructions;
