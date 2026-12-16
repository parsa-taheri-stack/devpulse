import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { increment } from "../redux/user.slice.tsx";

export default function Counter() {
  const count = useAppSelector((state) => state.users.value);
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(increment());
  };

  return <button onClick={handleClick}> {count}</button>;
}
