import Icard from "./Icard";
import reactImage from "../images/reactfsd.jpg";

function Icardgallery() {
  const student = [
    {
      college: "Abes Ec",
      roll: "1002",
      name: "Sahil",
      branch: "Cse",
    },
    {
      college: "Abes Ec",
      roll: "1002",
      name: "Sahil",
      branch: "Cse",
    },
    {
      college: "Abes Ec",
      roll: "1002",
      name: "Sahil",
      branch: "Cse",
    },
  ];
  return (
    <div>
      {/* <Icard college="ABES EC" roll="101" name="Sahil" branch="CSE" image={reactImage}/>

      <Icard college="ABES EC" roll="102" name="Rahul" branch="CSE" />

      <Icard college="ABES EC" roll="103" name="Aman" branch="CSE" /> */}
      {/* <Icard data={student}></Icard> */}

      {student.map((ele) => {
        return <Icard data={ele} />;
      })}
    </div>
  );
}

export default Icardgallery;
