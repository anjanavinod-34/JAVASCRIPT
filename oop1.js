class Employee{
    // methods
  constructor(id,ename,salary){
    this.empID=id
    this.empName=ename
    this.empSalary=salary
  }   

  displayData(){

    console.log(`
        ----------------EMPLOYEE DETAILS---------------
        ID:${this.empID}
        NAME:${this.empName}
        SALARY:${this.empSalary}
        
        `);
    
  }

}

const emp1=new Employee(100,"Mac Miller",56000)
emp1.displayData()

const emp2=new Employee(102," Millerius Cyrus",90000)
emp2.displayData()
