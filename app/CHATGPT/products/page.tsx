// app\CHATGPT\products\page.tsx
import Userlist from "./productlist";
const UserPage = () => {
  const users = [
  { id: 1, name: "Ram" },
  { id: 2, name: "Sita" },
  { id: 3, name: "Hari" }
];
  return <Userlist users={users}/>  
};

export default UserPage;