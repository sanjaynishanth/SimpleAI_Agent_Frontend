let memory = {};

export async function mockAgentResponse(prompt) {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const text = prompt.toLowerCase();

    // Calculator logic
    if (text.includes("calculate") || text.includes("what is")) {

        let expression = text
            .replace("what is", "")
            .replace("plus", "+")
            .replace("minus", "-")
            .replace("times", "*")
            .replace("multiplied by", "*")
            .replace("divided by", "/")
            .trim();

        const parts = expression.split(" "); // e.g., ["10", "+", "6"]
        const num1 = parseFloat(parts[0]);
        const operator = parts[1];
        const num2 = parseFloat(parts[2]);

        let result;
        if (operator === "+") result = num1 + num2;
        else if (operator === "-") result = num1 - num2;
        else if (operator === "*") result = num1 * num2;
        else if (operator === "/") result = num2 !== 0 ? num1 / num2 : "Error";


        return {
            original_prompt: prompt,
            chosen_tool: "calculator",
            tool_input: `${num1} ${operator} ${num2}`,
            response: { result }
        };
    }

    // Save memory logic
    const save = text.match(/remember my (.+?) is (.+)/);
    if (save) {
        const key = save[1].trim();
        const value = save[2].trim();
        memory[key] = value;
        return {
            original_prompt: prompt,
            chosen_tool: "memory_save",
            tool_input: `${key}: ${value}`,
            response: { key, value, status: "saved" }
        };
    }

    // Retrieve memory logic
    const read = text.match(/what is my (.+)/);
    if (read) {
        const key = read[1].trim();
        return {
            original_prompt: prompt,
            chosen_tool: "memory_read",
            tool_input: key,
            response: { key, value: memory[key] ?? null }
        };
    }

    // Default / fallback
    return {
        original_prompt: prompt,
        error: "I do not have a tool for that."
    };
}
