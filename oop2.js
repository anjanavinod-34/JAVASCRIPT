// create a student class with 4 properties:id,name,course,fees, define function for display student details


class Student{
    // methods
  constructor(id,sname,course,fees){
    this.stdID=id
    this.StudName=sname
    this.StudCourse=course
    this.StudFees=fees
  }   

  displayData(){

    console.log(`
        ----------------STUDENT DETAILS---------------
        ID:${this.stdID}
        NAME:${this.StudName}
        COURSE:${this.StudCourse}
        FEES:${this.StudFees}

        
        `);
    
  }

}

const stud1=new Student(100,"Meera Sasi"," MEARN STACK",75000)
stud1.displayData()

const stud2=new Student(102," Sera Varghese","PYTHON DEVELOPEMENT",85000)
stud2.displayData()
