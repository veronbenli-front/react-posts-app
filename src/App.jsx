import React, { useState,useRef} from 'react';
import Counter from './components/Counter';
import './css/App.css';
import Postitems from './components/Postitems';
import Postlist from './components/Postlist';
import MyButton from './components/UI/button/MyButton';
import MyInput from './components/UI/input/MyInput';
import PostForm from './components/PostForm';
import MySelect from './components/UI/select/MySelect';

function App() {

	const [posts,setPost]=useState(
		[
			{id:1,title:"Пиписька 1",body:"явно про пипиську"},
			{id:2,title:"Пиписька 2",body:"Очень много писек"},
			{id:3,title:"Пиписька 3",body:"А это вообще хуета"}
		]
	)

	const [selectedSort,setSelectedSort] = useState('')
	const [searchQuery, setSearchQuery] = useState('')
	const sortedPosts = getSortedPosts()

	function getSortedPosts() {
		console.log(selectedSort)
		if(selectedSort) {
			return [...posts].sort((a, b) => a[selectedSort].localeCompare(b[selectedSort]))
		}
		return posts
	}

	const handleSortChange = (sort) => {
		setSelectedSort(sort)
	}


	const removePost = (post) => {
		setPost(posts.filter(p => p.id !== post.id))
	}

	const createPost = (post) => {
		setPost([...posts, post])
	}

	// const sortedPosts = (sort) => {
	// 	setSelectedSort(sort)
	// 	setPost([...posts].sort((a, b) => a[sort].localeCompare(b[sort])))
	// 	return posts
	// }

	return (
		<div className='App'>
			<PostForm create={createPost}/>
			<hr style={{margin:"15px 0"}} />
			<div>
				<MyInput 
					type="text" 
					placeholder="Поиск"
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
				/>
			</div>
			<div>
				<MySelect 
					value={selectedSort}
					onChange={handleSortChange}	
					options={[
						{name:"По названию",value:"title"},
						{name:"По описанию",value:"body"}
					]}
					defaultOption="Сортировка по"
				/>
			</div>
			{
				posts.length === 0 
				? <h1>Посты не найдены</h1> 
				: <Postlist remove={removePost} posts={sortedPosts} title="Мои пиписьки" />
			}
		</div>
	);
}

export default App;

// Получение объекта события из элемента.

// function App() {
// 	function keyInLog(event) {
//     console.log(event.key);
//   }
	
// 	return <div>
// 		<input type="text" onKeyDown={keyInLog} />
// 	</div>;
// }

/////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Применение useState для изменения значения внутри счетчика

// function App() {

// 	const [state,randState]= useState(0)

// 	function increment() {
// 		randState(state+1)
// 	}

// 	function decrements() {
// 		randState(state-1)
// 	}

// 	return (
// 	<div>
// 		<p>{state}</p>
// 		<input type="button" onClick={increment} value="+" />
// 		<input type="button" onClick={decrements}  value="-" />
// 	</div>);
// }

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Изменение текстового содержания через useState

// function App() {

// 	const [state,randState]= useState(0)
// 	const [newText,textState]=useState("bobby")

// 	function increment() {
// 		randState(state+1)
// 		textState('Good')
// 	}

// 	function decrements() {
// 		randState(state-1)
// 		textState('Bad!')
// 	}


// 	return (
// 	<div>
// 		<p>{state}</p>
// 		<h1>{newText}</h1>
// 		<input type="button" onClick={increment} value="+" />
// 		<input type="button" onClick={decrements}  value="-" />
// 	</div>);
// }


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Перекрестное связывание формы и элемента


// function App() {

// 	const [state,randState]= useState(0)
// 	const [newText,textState]=useState("bobby")

// 	function increment() {
// 		randState(state+1)
// 		textState('Good')
// 	}

// 	function decrements() {
// 		randState(state-1)
// 		textState('Bad!')
// 	}


// 	return (
// 	<div>
// 		<p>{state}</p>
// 		<h1>{newText}</h1>
// 		<input type='text' value={newText} onChange={(event)=>textState(event.target.value)}/>
// 		<input type="button" onClick={increment} value="+" />
// 		<input type="button" onClick={decrements}  value="-" />
// 	</div>);
// }



////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Применение отдельной импортированной компоненты

// import React, { useState } from 'react';
// import Counter from './components/Counter';

// function App() {

// 	const [newText,textState]=useState("bobby")


// 	return (
// 	<div>
// 		<h1>{newText}</h1>
// 		<input type='text' value={newText} onChange={(event)=>textState(event.target.value)}/>
// 		<div>
// 			<Counter/>
// 			<Counter/>
// 			<Counter/>
// 			<Counter/>
// 		</div>
// 	</div>);
// }

// export default App;



///////////////////////////////////////////////////////////////////////////////////////////////////////////

// генерация поста через отдельный компонент с передачей пропса


// import './css/App.css';
// import Postitems from './components/Postitems';

// function App() {

// 	const [newText,textState]=useState("bobby")


// 	return (
// 		<div className='App'>
// 			<Postitems post={{id:1,title:"Пиписька",body:"Че то тут текст про пипиську"}}/>
// 		</div>
// 	);
// }

// export default App;

/////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Генерпция постов на основании массива с передачей в компоненту постов и компоненту списка постов

// import React, { useState } from 'react';
// import Counter from './components/Counter';
// import './css/App.css';
// import Postitems from './components/Postitems';
// import Postlist from './components/Postlist';

// function App() {

// 	const [posts,setPost]=useState(
// 		[
// 			{id:1,title:"Пиписька 1",body:"Че то тут текст про пипиську"},
// 			{id:2,title:"Пиписька 2",body:"Че то тут текст про пипиську 2"},
// 			{id:3,title:"Пиписька 3",body:"Че то тут текст про пипиську 3"}
// 		]
// 	)
// 		const [posts2,setPost2]=useState(
// 		[
// 			{id:1,title:"Хуиська 1",body:"Че то тут текст про пипиську"},
// 			{id:2,title:"Хуиська 2",body:"Че то тут текст про пипиську 2"},
// 			{id:3,title:"Хуиська 3",body:"Че то тут текст про пипиську 3"}
// 		]
// 	)


// 	return (
// 		<div className='App'>
// 			<Postlist posts={posts} title="Мои пиписьки" />
// 			<Postlist posts={posts2} title="Мои хуиськи" />
// 		</div>
// 	);
// }

// export default App;


/////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Добавление постов часть1



// import React, { useState,useRef} from 'react';
// import Counter from './components/Counter';
// import './css/App.css';
// import Postitems from './components/Postitems';
// import Postlist from './components/Postlist';
// import MyButton from './components/UI/button/MyButton';
// import MyInput from './components/UI/input/MyInput';

// function App() {

// 	const [posts,setPost]=useState(
// 		[
// 			{id:1,title:"Пиписька 1",body:"Че то тут текст про пипиську"},
// 			{id:2,title:"Пиписька 2",body:"Че то тут текст про пипиську 2"},
// 			{id:3,title:"Пиписька 3",body:"Че то тут текст про пипиську 3"}
// 		]
// 	)
// 	const [title,setTitle]=useState('')
// 	const bodyInputRef = useRef()
// 	const addNewPost = (e) => {
// 		e.preventDefault()
// 		console.log(title,bodyInputRef.current.value);
// 	}

// 	return (
// 		<div className='App'>
// 			<form>
// 				{/* Упровляемый компонент */}
// 				<MyInput 
// 					type="text" 
// 					placeholder='Название поста' 
// 					value={title} 
// 					onChange={e=>setTitle(e.target.value)} 
// 				/>	
// 				{/* Неупровляемый компонент */}
// 				<MyInput 
// 					type="text" 
// 					placeholder='Описание поста' 
// 					ref={bodyInputRef}
// 				/>
// 				<MyButton onClick={addNewPost}>Добавить пост</MyButton>
// 			</form>
// 			<Postlist posts={posts} title="Мои пиписьки" />
// 		</div>
// 	);
// }

// export default App;



/////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Создание новых постов через объект

// import React, { useState,useRef} from 'react';
// import Counter from './components/Counter';
// import './css/App.css';
// import Postitems from './components/Postitems';
// import Postlist from './components/Postlist';
// import MyButton from './components/UI/button/MyButton';
// import MyInput from './components/UI/input/MyInput';

// function App() {

// 	const [posts,setPost]=useState(
// 		[
// 			{id:1,title:"Пиписька 1",body:"Че то тут текст про пипиську"},
// 			{id:2,title:"Пиписька 2",body:"Че то тут текст про пипиську 2"},
// 			{id:3,title:"Пиписька 3",body:"Че то тут текст про пипиську 3"}
// 		]
// 	)
// 	const [newPost,setNewPost]=useState({title:'',body:''})


// 	const addNewPost = (e) => {
// 		e.preventDefault()
// 		setNewPost({title:'',body:''})
// 		setPost([...posts,newPost])
// 	}

// 	return (
// 		<div className='App'>
// 			<form>
// 				<MyInput 
// 					type="text" 
// 					placeholder='Название поста' 
// 					value={newPost.title} 
// 					onChange={e=>setNewPost({...newPost,title:e.target.value})} 
// 				/>	
// 				<MyInput 
// 					type="text" 
// 					placeholder='Описание поста' 
// 					value={newPost.body}
// 					onChange={e=>setNewPost({...newPost,body:e.target.value})}
// 				/>
// 				<MyButton onClick={addNewPost}>Добавить пост</MyButton>
// 			</form>
// 			<Postlist posts={posts} title="Мои пиписьки" />
// 		</div>
// 	);
// }

// export default App;

// Добовляем посты и удаляем их через тернарник проверяем, Алееееей Гоп!

// import React, { useState,useRef} from 'react';
// import Counter from './components/Counter';
// import './css/App.css';
// import Postitems from './components/Postitems';
// import Postlist from './components/Postlist';
// import MyButton from './components/UI/button/MyButton';
// import MyInput from './components/UI/input/MyInput';
// import PostForm from './components/PostForm';

// function App() {

// 	const [posts,setPost]=useState(
// 		[
// 			{id:1,title:"Пиписька 1",body:"Че то тут текст про пипиську"},
// 			{id:2,title:"Пиписька 2",body:"Че то тут текст про пипиську 2"},
// 			{id:3,title:"Пиписька 3",body:"Че то тут текст про пипиську 3"}
// 		]
// 	)

// 	const removePost = (post) => {
// 		setPost(posts.filter(p => p.id !== post.id))
// 	}

// 	const createPost = (post) => {
// 		setPost([...posts, post])
// 	}

// 	return (
// 		<div className='App'>
// 			<PostForm create={createPost}/>
// 			{
// 				posts.length === 0 
// 				? <h1>Посты не найдены</h1> 
// 				: <Postlist remove={removePost} posts={posts} title="Мои пиписьки" />
// 			}
// 		</div>
// 	);
// }

// export default App;

/////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Тут добавлена сортировка


// import React, { useState,useRef} from 'react';
// import Counter from './components/Counter';
// import './css/App.css';
// import Postitems from './components/Postitems';
// import Postlist from './components/Postlist';
// import MyButton from './components/UI/button/MyButton';
// import MyInput from './components/UI/input/MyInput';
// import PostForm from './components/PostForm';
// import MySelect from './components/UI/select/MySelect';

// function App() {

// 	const [posts,setPost]=useState(
// 		[
// 			{id:1,title:"Пиписька 1",body:"явно про пипиську"},
// 			{id:2,title:"Пиписька 2",body:"Очень много писек"},
// 			{id:3,title:"Пиписька 3",body:"А это вообще хуета"}
// 		]
// 	)

// 	const [selectedSort,setSelectedSort] = useState('')

// 	const removePost = (post) => {
// 		setPost(posts.filter(p => p.id !== post.id))
// 	}

// 	const createPost = (post) => {
// 		setPost([...posts, post])
// 	}

// 	const sortedPosts = (sort) => {
// 		setSelectedSort(sort)
// 		setPost([...posts].sort((a, b) => a[sort].localeCompare(b[sort])))
// 	}

// 	return (
// 		<div className='App'>
// 			<PostForm create={createPost}/>
// 			<hr style={{margin:"15px 0"}} />
// 			<div>
// 				<MySelect 
// 					value={selectedSort}
// 					onChange={sortedPosts}
// 					options={[
// 						// {name:"По умолчанию",value:"default"},
// 						{name:"По названию",value:"title"},
// 						{name:"По описанию",value:"body"}
// 					]}
// 					defaultOption="Сортировка по"
// 				/>
// 			</div>
// 			{
// 				posts.length === 0 
// 				? <h1>Посты не найдены</h1> 
// 				: <Postlist remove={removePost} posts={posts} title="Мои пиписьки" />
// 			}
// 		</div>
// 	);
// }

// export default App;