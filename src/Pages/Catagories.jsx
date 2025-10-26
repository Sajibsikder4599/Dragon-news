import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../assets/Component/NewsCard/NewsCard';

const Catagories = () => {

    const {id} = useParams()
    const data = useLoaderData();
const [categoryNews,setCategoryNews] = useState([])

    useEffect(()=>{

if(id==0){
     setCategoryNews(data);
     return
}else if(id=="1"){
       const filterNews = data.filter(
         (element) => element.others.is_today_pick == true
       );
       setCategoryNews(filterNews);
}else{
  const filterNews = data.filter((element) => element.category_id == id);
  setCategoryNews(filterNews);
}

      
    },[data,id])
    console.log(categoryNews);
    return (
      <div>
        <p>from cata gorty - {id}</p>
        {categoryNews.map((element)=><NewsCard element={element}></NewsCard>)
        }
      </div>
    );
};

export default Catagories;