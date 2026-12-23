const recipes = new Map([
  ["1", { dish: "רביולי אגוזי מלך", nuts: true, answer: "כן, במלית הרביולי יש אגוזי מלך." }],
  ["2", { dish: "פסטה ברוטב עגבניות", nuts: false, answer: "לא, במתכון הפסטה שלנו אין אגוזים." }],
  ["3", { dish: "טירמיסו פיסטוק", nuts: true, answer: "כן, קרם הטירמיסו מכיל פיסטוקים." }]
]);

export default {
  fetch(request) {
    const recipe = recipes.get(new URL(request.url).searchParams.get("dish"));
    return new Response(JSON.stringify(recipe ?? { error: "המנה לא נמצאה בתפריט." }), {
      status: recipe ? 200 : 404,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};
