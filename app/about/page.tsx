
// const Aboutpage = async() => {
//     console.log("SERVER COMPONENT");
//   return (
//     <>
//       <h1>About PAGE</h1>
//     </>
//   );
// };

// export default Aboutpage;


export const dynamicParams=false;
export async function generateStaticParams(){
    const data=[
        {version:"v1",topic:"install"},
        {version:"v1",topic:"config"},
        {version:"v2",topic:"install"}
    ]
    return data.map(item=>{
        return{version:item.version,topic:item.topic};
    });
}
export default async function Output(
    {params}:{params:Promise<{version:string,topic:string}>}
){
    const {version,topic}=await params;
    return(
        <p>{version} and {topic}</p>
    )
}