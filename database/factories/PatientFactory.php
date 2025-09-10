<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Patient;

class PatientFactory extends Factory {
    protected $model = Patient::class;
    public function definition(){
        return [
            'name' => $this->faker->name(),
            'age' => $this->faker->numberBetween(1,90),
            'gender' => $this->faker->randomElement(['Male','Female','Other']),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
        ];
    }
}
