import React from 'react'
import MyInput from './UI/input/MyInput';
import MySelect from './UI/select/MySelect';

const PostFilter = ({ filter, setFilter, limit, setLimit }) => {
    return (
        <div>
            <MyInput
                type="text"
                placeholder="Поиск"
                value={filter.query}
                onChange={(e) => setFilter({ ...filter, query: e.target.value })}
            />
            <MySelect
                value={filter.sort}
                onChange={selectedSort => setFilter({ ...filter, sort: selectedSort })}
                options={[
                    { name: "По названию", value: "title" },
                    { name: "По описанию", value: "body" }
                ]}
                defaultOption="Сортировка по"
            />
            <MySelect
                value={limit}
                onChange={(value) => setLimit(value)}
                defaultValue="Количество постов"
                options={[
                    { value: 5, name: 'По 5' },
                    { value: 10, name: 'По 10' },
                    { value: 20, name: 'По 20' },
                    { value: -1, name: 'Все' }
                ]}
            />
        </div>
    )
}

export default PostFilter