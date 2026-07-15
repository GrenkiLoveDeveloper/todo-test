<?php

declare(strict_types=1);

namespace App\Http\Requests\Task;

use App\Data\Enums\Task\TaskStatusEnum;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class IndexTaskRequest extends FormRequest {
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array {
        return [
            'status' => ['nullable', Rule::enum(TaskStatusEnum::class)],
            'search' => ['nullable', 'string', 'max:255'],
            'sortBy' => ['nullable', Rule::in(['due_date', 'status', 'created_at'])],
            'sortDirection' => ['nullable', Rule::in(['asc', 'desc'])],
            'page' => ['nullable', 'integer', 'min:1'],
            'perPage' => ['nullable', 'integer', 'between:1,50'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array {
        return [
            'sortBy.in' => 'Недопустимое поле сортировки',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array {
        return [
            'status' => 'статус',
            'search' => 'поиск',
            'sortBy' => 'поле сортировки',
            'sortDirection' => 'направление сортировки',
            'perPage' => 'количество элементов на странице',
        ];
    }

    /**
     * @return void
     */
    protected function prepareForValidation(): void {
        $this->merge([
            'page' => $this->page ? (int) $this->page : null,
            'perPage' => $this->perPage ? (int) $this->perPage : null,
        ]);
    }
}
