import unittest
from database_functions import connect_to_db, add_ingredient, get_ingredient

class DatabaseTests(unittest.TestCase):

    db_connection = None

    def setUp(self):
        global db_connection
        db_connection = connect_to_db()
    
    def test_add_ingredient(self):
        global db_connection
        # add test ingredient
        test_ingredient = add_ingredient(db_connection, "foo", "bar")

        # add ingredient that does not exist, should not throw
        add_ingredient(db_connection, "taco", "cat")

        # add existing ingredient, should be same as test
        existing = add_ingredient(db_connection, "foo", "bar")

        self.assertEqual(test_ingredient, existing)

    def test_get_ingredient(self):
        global db_connection
        # add test ingredient
        test_ingredient = add_ingredient(db_connection, "foo", "bar")

        # get existing ingredient
        existing = get_ingredient(db_connection, "foo")
        self.assertEqual(test_ingredient, existing)

    def test_add_recipe(self):
        pass

    def test_get_all_recipes(self):
        pass

    def test_get_recipe_by_id(self):
        pass

    def test_get_recipes_by_name(self):
        pass

    def test_update_recipe(self):
        pass

    def test_get_related(self):
        pass

    def test_remove(self):
        pass

if __name__ == "__main__":
    unittest.main()