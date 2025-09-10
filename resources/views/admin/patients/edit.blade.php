@extends('layouts.admin')
@section('content')
<h3>Edit Patient</h3>
<form method="POST" action="{{ route('admin.patients.update',$p->id) }}">@csrf @method('PUT')
  <div class="mb-3"><label>Name</label><input name="name" value="{{ $p->name }}" class="form-control" required></div>
  <div class="mb-3"><label>Age</label><input name="age" value="{{ $p->age }}" class="form-control"></div>
  <div class="mb-3"><label>Gender</label><input name="gender" value="{{ $p->gender }}" class="form-control"></div>
  <div class="mb-3"><label>Email</label><input name="email" value="{{ $p->email }}" class="form-control"></div>
  <div class="mb-3"><label>Phone</label><input name="phone" value="{{ $p->phone }}" class="form-control"></div>
  <button class="btn btn-primary">Update</button>
</form>
@endsection
