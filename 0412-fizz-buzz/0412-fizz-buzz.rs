impl Solution {
    pub fn fizz_buzz(n: i32) -> Vec<String> {
        let mut result = vec![];
        for i in 1..=n {
    
       let value = (i%5,i%3);
       match value {
           (0,0)=>result.push("FizzBuzz".to_string()),
           (0,_)=>result.push("Buzz".to_string()),
           (_,0)=>result.push("Fizz".to_string()),
           _    =>result.push((format!("{}",i)))    
           
       }
   }
   result
    }
}