
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain.schema import BaseMessage
from typing import TypedDict

# ------------------------------
# Step 1: Define the State
# ------------------------------
class GraphState(TypedDict):
    """Defines the state (data) that flows between nodes."""
    user_name: str
    user_query: str
    agent_reply: str

# ------------------------------
# Step 2: Define Node Functions
# ------------------------------
def greet_user(state: GraphState):
    """First node - greets the user."""
    print("🟢 Greeting Node Executed")
    state["agent_reply"] = f"Hello {state['user_name']}! How can I assist you today?"
    return state

def ask_question(state: GraphState):
    """Second node - processes user query."""
    print("🟡 Question Node Executed")
    state["agent_reply"] = f"You asked: '{state['user_query']}'. Let me think..."
    return state

def respond_to_user(state: GraphState):
    """Third node - final reply."""
    print("🔵 Response Node Executed")
    state["agent_reply"] = f"I found the best solution for your question: '{state['user_query']}'."
    return state
 ------------------------------
# Step 3: Create the Graph
# ------------------------------
graph = StateGraph(GraphState)
# Add nodes
graph.add_node("greet_user", greet_user)
graph.add_node("ask_question", ask_question)
graph.add_node("respond_to_user", respond_to_user)
# Add edges (connect the flow)
graph.add_edge("greet_user", "ask_question")
graph.add_edge("ask_question", "respond_to_user")
# Mark where the graph starts and ends
graph.set_entry_point("greet_user")
graph.add_edge("respond_to_user", END)
# ------------------------------
# Step 4: Compile and Run
# ------------------------------
# Compile the graph
app = graph.compile()

# Define initial state (input)
init_state = {
    "user_name": "Varalakshmi",
    "user_query": "How to reset my account password?",
    "agent_reply": ""
}
# Run the graph
final_state = app.invoke(init_state)

# ------------------------------
# Step 5: Output
# ------------------------------
print("\n✅ Final Output:")
print(final_state["agent_reply"])
