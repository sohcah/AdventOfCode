use std::thread::current;
use aocutils::Expected;
use aocutils::with_aoc;
use aocutils::aoc_log;

fn main() {
    with_aoc(|input| {
        let mut sum = 0;
        for line in input.lines() {
            aoc_log!("{}", line);
            let mut current_number = 0;
            for char in line.chars() {
                if char.is_numeric() {
                    current_number *= 10;
                    current_number += char.to_digit(10).unwrap();
                } else if current_number != 0 {
                    aoc_log!("{}", current_number);
                    current_number = 0;
                }
            }
            if current_number != 0 {
                aoc_log!("{}", current_number);
            }
        }
        sum
    }, Expected::test(4361).actual(556367));
}
