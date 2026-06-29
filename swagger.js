// const swaggerJSDoc = require("swagger-jsdoc");

// const options = {
//     definition: {
//         openapi: "3.0.0",
//         info: {
//             title: "Student API",
//             version: "1.0.0",
//             description: "Learning Swagger with Express"
//         },
//         servers: [
//             {
//                 url: "http://localhost:3000"
//             }
//         ]
//     },

//     apis: ["./routes/*.js"]
// };
const swaggerJSDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Student API",
            version: "1.0.0"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ],

        components: {
            schemas: {
                CreateStudentDto: {
                    type: "object",

                    required: [
                        "name",
                        "age",
                        "email"
                    ],

                    properties: {
                        name: {
                            type: "string",
                            example: "Ali"
                        },

                        age: {
                            type: "integer",
                            example: 20
                        },

                        email: {
                            type: "string",
                            example: "ali@gmail.com"
                        }
                    }
                }
            }
        }
    },

    apis: ["./routes/*.js"]
};

// ✅ Generate Swagger AFTER options are defined
const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;