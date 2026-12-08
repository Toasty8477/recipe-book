import unittest
import uuid

from database_functions import (
    add_ingredient,
    add_recipe,
    connect_to_db,
    get_all_recipes,
    get_ingredient,
    get_recipe_by_id,
    get_recipes_by_name,
    remove_recipe,
    update_recipe_details,
)
from pydantic_defs import IngredientModel

class DatabaseTests(unittest.TestCase):

    def setUp(self):
        self.db_connection = connect_to_db()
        suffix = uuid.uuid4().hex[:8]
        self.recipe_name = f"test_recipe_{suffix}"
        self.recipe_name_2 = f"test_recipe_{suffix}_2"
        self.updated_name = f"test_updated_{suffix}"
        self.ingredient_name = f"test_ingredient_{suffix}"
        self.recipe_ids = []

        cursor = self.db_connection.cursor()
        cursor.execute(
            "INSERT IGNORE INTO unit (unit_name, unit_type) VALUES (%s, %s)",
            ("test", "Mass"),
        )
        self.db_connection.commit()
        cursor.close()

    def tearDown(self):
        cursor = self.db_connection.cursor()
        for recipe_id in self.recipe_ids:
            cursor.execute("DELETE FROM goes_with WHERE dish_1_id = %s OR dish_2_id = %s", (recipe_id, recipe_id))
            cursor.execute("DELETE FROM used_in WHERE recipe_id = %s", (recipe_id,))
            cursor.execute("DELETE FROM recipe WHERE recipe_id = %s", (recipe_id,))
        cursor.execute("DELETE FROM ingredient WHERE ingredient_name = %s", (self.ingredient_name,))
        cursor.execute("DELETE FROM unit WHERE unit_name = %s", ("test",))
        self.db_connection.commit()
        cursor.close()

    def add_test_recipe(self, name=None, ingredients=None):
        if name is None:
            name = self.recipe_name
        if ingredients is None:
            ingredients = [
                IngredientModel(
                    name=self.ingredient_name,
                    type="test_type",
                    quantity=2,
                    unit="test",
                )
            ]
            add_ingredient(self.db_connection, self.ingredient_name, "test_type")

        recipe_id = add_recipe(
            self.db_connection,
            name,
            "test",
            "test instructions",
            ingredients,
        )
        self.recipe_ids.append(recipe_id)
        return recipe_id
    
    def test_add_ingredient(self):
        global db_connection
        # add test ingredient
        test_ingredient = add_ingredient(self.db_connection, "foo", "bar")

        # add ingredient that does not exist, should not throw
        add_ingredient(self.db_connection, "taco", "cat")

        # add existing ingredient, should be same as test
        existing = add_ingredient(self.db_connection, "foo", "bar")

        self.assertEqual(test_ingredient, existing)

    def test_get_ingredient(self):
        global db_connection
        # add test ingredient
        test_ingredient = add_ingredient(self.db_connection, "foo", "bar")

        # get existing ingredient
        existing = get_ingredient(self.db_connection, "foo")
        self.assertEqual(test_ingredient, existing)

    def test_add_recipe(self):
        add_ingredient(self.db_connection, self.ingredient_name, "test_type")

        recipe_id = self.add_test_recipe()

        result = get_recipe_by_id(self.db_connection, recipe_id)
        self.assertEqual(result[0][0], recipe_id)
        self.assertEqual(result[0][1], self.recipe_name)
        self.assertEqual(result[0][6], self.ingredient_name)

    def test_get_all_recipes(self):
        recipe_id = self.add_test_recipe()

        recipes = get_all_recipes(self.db_connection)

        self.assertIn((recipe_id, self.recipe_name, "test"), recipes)

    def test_get_recipe_by_id(self):
        recipe_id = self.add_test_recipe()

        result = get_recipe_by_id(self.db_connection, recipe_id)

        self.assertEqual(len(result), 1)
        self.assertEqual(result[0][0:4], (recipe_id, self.recipe_name, "test", "test instructions"))
        self.assertEqual(result[0][4:7][1], "test")
        self.assertEqual(result[0][6], self.ingredient_name)

    def test_get_recipes_by_name(self):
        recipe_id = self.add_test_recipe()

        result = get_recipes_by_name(self.db_connection, self.recipe_name)

        self.assertEqual(result, [(recipe_id, self.recipe_name, "test")])

    def test_update_recipe(self):
        recipe_id = self.add_test_recipe()

        update_recipe_details(
            self.db_connection,
            recipe_id,
            self.updated_name,
            "updated",
            "updated instructions",
        )

        result = get_recipe_by_id(self.db_connection, recipe_id)
        self.assertEqual(
            result[0][0:4],
            (recipe_id, self.updated_name, "updated", "updated instructions"),
        )

    def test_remove(self):
        recipe_id = self.add_test_recipe()

        removed = remove_recipe(self.db_connection, recipe_id)

        self.assertTrue(removed)
        self.assertEqual(get_recipe_by_id(self.db_connection, recipe_id), [])

if __name__ == "__main__":
    unittest.main()