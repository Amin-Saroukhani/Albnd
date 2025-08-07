export default function Card({title,
    img,
    rate,
    price,
    voteCount,
    location,
    isOnline,
    key}) {
    return (
        <div className="flex gap-1 flex-col relative">
            <img className="object-cover h-96 rounded-md w-96" src={img} alt="" />
            <div className="flex items-center gap-1">
                <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.52447 0.463525C5.67415 0.00286925 6.32585 0.00286996 6.47553 0.463525L7.45934 3.49139C7.52628 3.6974 7.71826 3.83688 7.93487 3.83688H11.1186C11.6029 3.83688 11.8043 4.45669 11.4124 4.74139L8.83679 6.61271C8.66155 6.74003 8.58822 6.96572 8.65516 7.17173L9.63897 10.1996C9.78864 10.6602 9.2614 11.0433 8.86955 10.7586L6.29389 8.88729C6.11865 8.75997 5.88135 8.75997 5.70611 8.88729L3.13045 10.7586C2.73859 11.0433 2.21136 10.6602 2.36103 10.1996L3.34484 7.17173C3.41178 6.96572 3.33845 6.74003 3.16321 6.61271L0.587553 4.74139C0.195696 4.45669 0.397084 3.83688 0.881446 3.83688H4.06513C4.28174 3.83688 4.47372 3.6974 4.54066 3.49139L5.52447 0.463525Z" fill="#FE395C"></path></svg>
                <span className="text-gray-500">({rate})</span>
                <span className="text-gray-500">{location}</span>
            </div>
            <div>
                <p className="line-clamp-1">{title}</p>
            </div>
            <div>
                <span className="font-bold">from {price}</span>
                <span> /person</span>
            </div>
            {isOnline && (<div className="absolute left-2 top-2 bg-slate-100 px-5 py-1 rounded-sm">
                Online
            </div>)}
            
        </div>
    )
}