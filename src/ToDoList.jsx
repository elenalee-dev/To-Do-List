import { Component } from "react";
import img from './check.png';

export class ToDoList extends Component {
    state = {
        userInput: "",
        taskList: []
    }

    onChangeEvent(e) {
        this.setState({userInput: e})
    }

    addTask(input) {
        if (input === "") {
            alert("Please add a task!")
        } else {
            let listArray = this.state.taskList;
            listArray.push(input);
            this.setState({taskList: listArray, userInput: ""})
        }
    }

    deleteTask() {
        let listArray = this.state.taskList;
        listArray = [];
        this.setState({taskList: listArray})
    }

    crossWord(event) {
        const li = event.target;
        li.classList.toggle('crossed');
    }

    onFormSubmit(e) {
        e.preventDefault();
    }

    render() {
        return(
            <div>
                <form onSubmit={this.onFormSubmit}>
                    <div className="container">
                        <input type="text"
                        placeholder="What should I have to do?"
                        onChange={(e) => this.onChangeEvent(e.target.value)}
                        value={this.state.userInput} />
                    </div>
                    <div className="container">
                        <button className="btn btn-add" onClick={() => this.addTask(this.state.userInput)}>Add task</button>
                    </div>
                    <ul>
                        {this.state.taskList.map((item, index) => (
                            <li onClick={this.crossWord} key={index}>
                            <img src={img} alt="check" width="25px"/>
                            {item}</li>
                        ))}
                    </ul>
                    <div className="container">
                        <button className="btn btn-delete" onClick={() => this.deleteTask()}>Delete all tasks</button>
                    </div>
                </form>     
            </div>
        )
    }
}