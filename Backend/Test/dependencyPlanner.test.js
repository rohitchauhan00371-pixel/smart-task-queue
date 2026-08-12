const { getExecutionOrder } = require("../utils/dependencyPlanner");

describe("Dependency Planner", () => {
  test("should return a valid execution order", () => {

    const tasks = [

      {
        id: "design",
        depends_on: []
      },

      {
        id: "api",
        depends_on: ["design"]
      },

      {
        id: "ui",
        depends_on: ["design"]
      },

      {
        id: "release",
        depends_on: ["api", "ui"]
      }

    ];

    const result = getExecutionOrder(tasks);
    expect(result).toHaveLength(4);
    expect(
      result.indexOf("design")
    ).toBeLessThan(
      result.indexOf("api")
    );
    expect(
      result.indexOf("design")
    ).toBeLessThan(
      result.indexOf("ui")
    );
    expect(
      result.indexOf("api")
    ).toBeLessThan(
      result.indexOf("release")
    );
    expect(
      result.indexOf("ui")
    ).toBeLessThan(
      result.indexOf("release")
    );

  });
  test("should handle independent tasks", () => {

    const tasks = [

      {
        id: "frontend",
        depends_on: []
      },

      {
        id: "backend",
        depends_on: []
      },

      {
        id: "database",
        depends_on: []
      }

    ];
    const result = getExecutionOrder(tasks);
    expect(result).toHaveLength(3);
    expect(result).toEqual(
      expect.arrayContaining([
        "frontend",
        "backend",
        "database"
      ])
    );

  });

  test("should detect circular dependency", () => {

    const tasks = [

      {
        id: "api",
        depends_on: ["ui"]
      },

      {
        id: "ui",
        depends_on: ["api"]
      }

    ];
    expect(() => {

      getExecutionOrder(tasks);

    }).toThrow(
      "Circular dependency detected"
    );

  });

  test("should detect missing dependency", () => {

    const tasks = [

      {
        id: "api",
        depends_on: ["database"]
      }

    ];


    expect(() => {

      getExecutionOrder(tasks);

    }).toThrow(
      "Missing dependency: database required by api"
    );

  });

});