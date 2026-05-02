import {JobOrder} from "./JobOrder";

class Stores {

    constructor() {
        this.JobOrder            = new JobOrder();
    }

    setPatient = (JobOrder) => {
        return this.JobOrder.setStudent(JobOrder);
    };
}

const instance = new Stores();

export {instance as stores};