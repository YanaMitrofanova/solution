async function main(){
    // технический метод для остановки времени
    const sleep = async (n) => new Promise((resolve) => setTimeout(resolve, n))
  
  
    let counter = 0
  
    function func(){
        return ++counter
    }
    // писть код тут
    function createCash(fn, ttl) {
        const cache = new Map();
      
        return function (...args) {
          const key = JSON.stringify(args);
          const now = Date.now();
      
          if (cache.has(key)) {
            const { value, timestamp } = cache.get(key);
      
            if (now - timestamp < ttl) {
              return value; // возвращаем кэш
            }
      
            cache.delete(key); // устарело
          }
      
          const result = fn.apply(this, args);
      
          cache.set(key, {
            value: result,
            timestamp: now,
          });
      
          return result;
        };
      }
  
    // пример использования
    const myCash = createCash(func, 1000) // функция принимает на ход функцию для вызова, и время через которое значение становится неактуальным
  
    await sleep(1000)
    console.log(myCash()) // 1
    console.log(myCash()) // 1
  
  
    await sleep(3000)
    console.log(myCash()) // 2
    console.log(myCash()) // 2
  
  }
  
  main()