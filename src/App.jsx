import { useEffect, useState } from 'react';
import './App.css'
import CategoryList from './components/CategoryList';
import Chart from './components/Chart';
function App() {

    const [error,setError] =useState(null)
    const [loading,setLoading]=useState(true);
    const [selectedCategory,setSelectedCategory]=useState(-1)
    const [data, setData]=useState([])
  useEffect(()=>{
    async function load(){
      try {
        setLoading(true);
        const questionsRes = await  fetch('https://opentdb.com/api.php?amount=50')
        const questionsJSON = await questionsRes.json();
        setData(Object.values(questionsJSON.results.reduce((acc,q)=>{
              const parser = new DOMParser();
              const decodedCategory = parser.parseFromString(q.category, 'text/html').body.textContent;

          if(!acc[decodedCategory]){
            acc[decodedCategory]={name:decodedCategory,easy:0,medium:0,hard:0}
          }
          acc[decodedCategory][q.difficulty]++;
          return acc;
        },{})))
      } catch (err) {
        setError(err.message || String(err))
      } finally{
        setLoading(false)
      }
    }
    load()
  },[])
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300 p-20">
      {loading&&(<h3 className="h-screen w-screen flex justify-center">Loading</h3>)}
      {!loading&&error&&(<>
        <h2>Error loading page</h2>
        <p>Error message: {error}</p>
        <p>Pleasr reload this page or try later</p>
      </>)}
      {!loading && !error && (<>
        <CategoryList categories={data} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
        {selectedCategory!=-1?<Chart data={data.filter(dat=>dat.name==selectedCategory)}/>:<Chart data={data}/>}
        </>
      )}
        </div>
  );
}

export default App
